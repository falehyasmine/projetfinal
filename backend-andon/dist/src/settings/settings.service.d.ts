import { UpdateEscalationDelayDto } from './dto/update-escalation-delay.dto';
export declare class SettingsService {
    private escalationDelays;
    getEscalationDelays(): {
        technicienDelay: number;
        superviseurDelay: number;
        adminDelay: number;
        reminderInterval: number;
    };
    updateEscalationDelays(updateEscalationDelayDto: UpdateEscalationDelayDto): {
        technicienDelay: number;
        superviseurDelay: number;
        adminDelay: number;
        reminderInterval: number;
    };
}
