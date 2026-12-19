export function redirectSystemPath({ path }: { path: string; initial: boolean }) {
    try {
        if (!path.startsWith("vcn://")) {
            // Handle third-party URLs
            return "/(app)/(tabs)?filePath=" + encodeURIComponent(path);
        }
        return path;
    } catch {
        // Do not crash inside this function! Instead you should redirect users
        // to a custom route to handle unexpected errors, where they are able to report the incident
        return '/(app)/(tabs)';
    }
}
