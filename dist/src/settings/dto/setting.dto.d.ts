export declare class UpdateSettingDto {
    key: string;
    value: string;
    description?: string;
}
export declare class ToggleFeatureFlagDto {
    name: string;
    isEnabled: boolean;
    description?: string;
}
export declare class CreateBannerDto {
    title: string;
    imageUrl: string;
    targetUrl?: string;
    position?: string;
    startDate?: string;
    endDate?: string;
    isActive?: boolean;
}
export declare class UpdateAppVersionDto {
    platform: string;
    latestVersion: string;
    minVersion: string;
    forceUpdate: boolean;
    updateUrl: string;
    releaseNotes?: string;
}
