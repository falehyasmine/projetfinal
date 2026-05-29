import { SettingsService } from './settings.service';
import { UpdateEscalationDelayDto } from './dto/update-escalation-delay.dto';
export declare class SettingsController {
    private readonly settingsService;
    constructor(settingsService: SettingsService);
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
