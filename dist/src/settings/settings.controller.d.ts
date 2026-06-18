import { SettingsService } from './settings.service';
import { UpdateSettingDto, ToggleFeatureFlagDto, CreateBannerDto, UpdateAppVersionDto } from './dto/setting.dto';
export declare class SettingsController {
    private readonly settingsService;
    constructor(settingsService: SettingsService);
    getStartupConfig(platform: string, version: string): Promise<{
        maintenanceMode: boolean;
        featureFlags: string[];
        versionCheck: {
            isUpdateAvailable: boolean;
            isForceUpdate: boolean;
            latestVersion: string;
            updateUrl: string;
            releaseNotes: string | null;
        } | null;
    }>;
    upsertSetting(req: any, dto: UpdateSettingDto): Promise<{
        id: string;
        updatedAt: Date;
        description: string | null;
        key: string;
        value: string;
        updatedBy: string | null;
    }>;
    toggleFeatureFlag(dto: ToggleFeatureFlagDto): Promise<{
        id: string;
        updatedAt: Date;
        name: string;
        description: string | null;
        isEnabled: boolean;
    }>;
    createBanner(dto: CreateBannerDto): Promise<{
        id: string;
        createdAt: Date;
        title: string;
        isActive: boolean;
        imageUrl: string;
        targetUrl: string | null;
        startDate: Date | null;
        endDate: Date | null;
        position: string;
    }>;
    getActiveBanners(position?: string): Promise<{
        id: string;
        createdAt: Date;
        title: string;
        isActive: boolean;
        imageUrl: string;
        targetUrl: string | null;
        startDate: Date | null;
        endDate: Date | null;
        position: string;
    }[]>;
    updateAppVersion(dto: UpdateAppVersionDto): Promise<{
        id: string;
        updatedAt: Date;
        platform: string;
        latestVersion: string;
        minVersion: string;
        forceUpdate: boolean;
        updateUrl: string;
        releaseNotes: string | null;
    }>;
}
