// serviceManager.ts
import { PlaybackService } from './playback/PlaybackService';
import DocumentProcessor from './processors/document/DocumentProcessor';
import { TextService } from './text/textService';
import WebViewService from './webview/webviewService';

// Define a union of service names for type safety
type ServiceNames = 'DocumentProcessor' | 'PlaybackService' | 'WebViewService' | 'TextService';

// Create a mapping between service names and their respective types
interface Services {
    DocumentProcessor: DocumentProcessor;
    PlaybackService: PlaybackService;
    WebViewService: WebViewService;
    TextService: TextService;
}

/**
 * Centralized resolver for singleton service instances used across the app.
 */
class ServiceManager {
    private static services: Partial<Record<ServiceNames, any>> = {};

    // Use generics to enforce type safety on the returned service
    /**
     * Resolves and memoizes service singletons by service name.
     */
    static getService<T extends ServiceNames>(serviceName: T, ...args: any[]): Services[T] {
        if (!this.services[serviceName]) {
            switch (serviceName) {
                case 'DocumentProcessor':
                    this.services[serviceName] = DocumentProcessor.getInstance(...args);
                    break;
                case 'PlaybackService':
                    this.services[serviceName] = PlaybackService.getInstance(...args);
                    break;
                case 'WebViewService':
                    this.services[serviceName] = WebViewService.getInstance(...args); // Assuming it's a singleton
                    break;
                case 'TextService':
                    this.services[serviceName] = TextService.getInstance();
                    break;
                default:
                    throw new Error(`Service ${serviceName} not found`);
            }
        }
        return this.services[serviceName] as Services[T];
    }
}

export default ServiceManager;
