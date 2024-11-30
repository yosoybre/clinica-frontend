import { Injectable } from '@angular/core';
import { GenericCrudHttpService } from '../../core/services/api/generic-crud-http.service';
import { LabAnalysis } from '../../shared/models/lab-analysis.model';

@Injectable({
  providedIn: 'root'
})
export class LabAnalysisHttpService extends GenericCrudHttpService<LabAnalysis> {
  private readonly mainPath = 'lab-analysis';
  constructor() {
    super();
    this.setPath(this.mainPath);
  }
}
