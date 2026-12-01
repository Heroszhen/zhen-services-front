import { Component, OnInit, HostListener, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { NgxDocViewerModule } from 'ngx-doc-viewer';
import { MessageEventRequest, FileExtensionEnum, OFFICE_EXTENSIONS } from '../../models/FileViewer';
import { environment } from '../../../environments/environment';
import { isEmpty, isMobile } from '../../services/util';
import { PdfViewerComponent } from '../../components/pdf-viewer/pdf-viewer.component';
import { SafePipe } from '../../pipes/safe.pipe';

@Component({
  selector: 'app-file-viewer',
  standalone: true,
  imports: [NgxDocViewerModule, PdfViewerComponent, SafePipe],
  templateUrl: './file-viewer.component.html',
  styleUrl: './file-viewer.component.scss',
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
})
export class FileViewerComponent implements OnInit {
  filename?: string;
  url: string | null = null;
  viewerUrl: string | null = null;
  extension: string | null = null;
  FileExtensionEnum = FileExtensionEnum;
  officeExtensions = OFFICE_EXTENSIONS;
  loading: boolean = true;
  isOnMobile: boolean = isMobile();

  ngOnInit(): void {
    console.log("Merci d'utiliser Zhen Service");
  }

  @HostListener('window:message', ['$event'])
  onMessage(event: MessageEvent) {
    if (!environment.fileViewerOrigins.includes(event.origin)) return;

    const request = event.data as MessageEventRequest;
    if (isEmpty(request.payload['extension']) || isEmpty(request.payload['url'])) {
      console.error('Extension or url is not found');
      return;
    }

    this.extension = request.payload.extension.toLowerCase();
    this.url = request.payload.url;
  }

  handleDocLoaded() {
    this.loading = false;
  }

  /**
   * @description
   */
  fetchPDF(url: string) {
    fetch(url)
      .then((response) => response.blob())
      .then((blob) => (this.url = URL.createObjectURL(blob)));
  }
}
