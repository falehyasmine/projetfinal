import { Injectable } from '@nestjs/common';
import { UpdateEscalationDelayDto } from './dto/update-escalation-delay.dto';

@Injectable()
export class SettingsService {
  private escalationDelays = {
    technicienDelay: 5,
    superviseurDelay: 10,
    adminDelay: 15,
    reminderInterval: 2,
  };

  getEscalationDelays() {
    return this.escalationDelays;
  }

  updateEscalationDelays(updateEscalationDelayDto: UpdateEscalationDelayDto) {
    this.escalationDelays = { ...this.escalationDelays, ...updateEscalationDelayDto };
    return this.escalationDelays;
  }
}
