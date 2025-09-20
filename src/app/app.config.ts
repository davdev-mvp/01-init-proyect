import { ApplicationConfig, provideBrowserGlobalErrorListeners, provideZonelessChangeDetection } from '@angular/core';
import { provideRouter } from '@angular/router';

import { routes } from './app.routes';
import { provideClientHydration, withEventReplay } from '@angular/platform-browser';
import { environment } from '../environments/environment';
import { APP_CONFIG } from './core/config/app-config';
import { provideEquipmentRepository } from './infrastructure/equipment';





export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideZonelessChangeDetection(),
    provideRouter(routes), provideClientHydration(withEventReplay()),
    provideEquipmentRepository(),
    {
      provide: APP_CONFIG, useValue: {
        apiUrl: environment.API_URL,
        useFakeApi: environment.USE_FAKE_API
      }
    }
  ]
};
