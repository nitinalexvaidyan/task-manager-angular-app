import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { App } from './app/app';
import { ModuleRegistry, AllCommunityModule } from 'ag-grid-community';
import { CellSelectionModule } from 'ag-grid-enterprise';
import { ExcelExportModule } from 'ag-grid-enterprise';

ModuleRegistry.registerModules([AllCommunityModule, CellSelectionModule, ExcelExportModule]);

bootstrapApplication(App, appConfig).catch((err) => console.error(err));
