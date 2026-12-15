export class RequestHandler {
  private baseUrl: string;
  private apiPath: string = '';
  private queryParams: object = {};
  private apiHeaders: object = {};
  private apiBody: object = {};

  url(url: string) {
    this.baseUrl = url;
    return this;
  }

  path(path: string) {
    this.apiPath = path;
    return this;
  }

  params(params: object) {
    this.queryParams = params;
    return this;
  }

  headers(headres: object) {
    this.apiHeaders = headres;
    console.log(this.apiHeaders);
    return this;
  }

  body(body: object) {
    this.apiBody = body;
    return this;
  }

  getUrl() {
    const url = new URL(`baseUrl`);
  }
}
