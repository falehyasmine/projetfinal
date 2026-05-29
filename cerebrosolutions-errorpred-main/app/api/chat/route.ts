import { NextRequest, NextResponse } from 'next/server'
import { buildApiUrl } from '@/lib/backend-url'

const GROQ_API_KEY = process.env.NEXT_PUBLIC_GROQ_API_KEY

async function getContextData(request: NextRequest) {
  try {
    // Extract JWT token from cookies
    const cookiesList = request.cookies
    const token = cookiesList.get('sf_token')?.value
    
    const headers: any = {
      'Content-Type': 'application/json',
    }
    
    // Add authorization header if token exists
    if (token) {
      headers['Authorization'] = `Bearer ${token}`
    }
    
    const response = await fetch(buildApiUrl('/chat/database-context'), {
      headers,
    })
    
    if (response.ok) {
      return await response.json()
    }
    console.error(`Backend returned ${response.status}:`, await response.text())
    return null
  } catch (error) {
    console.error('Failed to fetch context:', error)
    return null
  }
}

function buildContextPrompt(context: any): string {
  if (!context) return ''

  let prompt = '\n\n--- FACTORY DATA CONTEXT ---\n'
  
  if (context.machinesCount) {
    prompt += `Total Machines: ${context.machinesCount}\n`
  }

  if (context.recentMachines?.length > 0) {
    prompt += `\nActive Machines:\n`
    context.recentMachines.forEach((m: any) => {
      prompt += `- ${m.nom} (${m.ligneId})\n`
    })
  }

  if (context.activeAlerts?.length > 0) {
    prompt += `\nActive Alerts (${context.activeAlerts.length}):\n`
    context.activeAlerts.slice(0, 5).forEach((a: any) => {
      prompt += `- [${a.priority}] ${a.message} (${a.status})\n`
    })
  }

  if (context.ongoingInterventions?.length > 0) {
    prompt += `\nOngoing Interventions:\n`
    context.ongoingInterventions.forEach((i: any) => {
      prompt += `- ${i.nom} (${i.status})\n`
    })
  }

  if (context.teamMembers?.length > 0) {
    prompt += `\nTeam Members:\n`
    context.teamMembers.forEach((u: any) => {
      prompt += `- ${u.prenom} ${u.nom} (${u.role}) - ${u.poste}\n`
    })
  }

  prompt += '\n--- END CONTEXT ---\n'
  return prompt
}

export async function POST(request: NextRequest) {
  try {
    const { message, sessionId, userId } = await request.json();

    if (!message) {
      return NextResponse.json(
        { error: 'Message is required' },
        { status: 400 }
      );
    }

    if (!GROQ_API_KEY) {
      return NextResponse.json(
        { error: 'Groq API key not configured. Get one at https://console.groq.com' },
        { status: 500 }
      );
    }

    // Récupérer les données contextuelles du backend
    const contextData = await getContextData(request);
    const contextPrompt = buildContextPrompt(contextData);

    // Construire le prompt avec le contexte
    const fullPrompt = `You are a SmartFactory AI Assistant. You have access to real factory data and must answer questions ONLY based on this data.

  ${contextPrompt}

  Instructions:
  - Answer concisely and professionally
  - If asked about something not in the data, say "I don't have that information in the system"
  - Use specific numbers and names from the data when available
  - Help with machine monitoring, alerts, interventions, and team management

  User Question: ${message}`;

    // DEBUG: log le prompt complet envoyé à l'IA
    console.log('PROMPT_TO_AI:\n', fullPrompt);

    // Enregistrer le message utilisateur si sessionId fourni
    if (sessionId && userId) {
      await fetch(buildApiUrl('/chat/messages'), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ sessionId, role: 'user', content: message }),
      });
    }

    const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${GROQ_API_KEY}`,
      },
      body: JSON.stringify({
        model: 'llama-3.3-70b-versatile',
        messages: [
          {
            role: 'user',
            content: fullPrompt,
          },
        ],
        temperature: 0.7,
        max_tokens: 500,
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      console.error('Groq API error:', {
        status: response.status,
        error: data.error,
      });
      return NextResponse.json(
        { error: data.error?.message || 'Failed to get response from AI' },
        { status: response.status }
      );
    }

    const aiResponse = data.choices?.[0]?.message?.content;

    if (!aiResponse) {
      console.error('No response in data:', data);
      return NextResponse.json(
        { error: 'No response generated' },
        { status: 500 }
      );
    }

    // Enregistrer la réponse assistant si sessionId fourni
    if (sessionId && userId) {
      await fetch(buildApiUrl('/chat/messages'), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ sessionId, role: 'assistant', content: aiResponse }),
      });
    }

    return NextResponse.json({ response: aiResponse });
  } catch (error: any) {
    console.error('Chat API error:', error);
    return NextResponse.json(
      { error: error.message || 'Failed to process chat request' },
      { status: 500 }
    );
  }
}
