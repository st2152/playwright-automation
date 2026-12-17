export class RequestHandler {
  private baseUrl: string = '';
  private apiPath: string = '';
  private queryParams: object = {};
  private apiHeaders: object = {};
  private apiBody: object = {};
  private defaultBaseUrl: string = `https://conduit-api.bondaracademy.com/api`;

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
    return this;
  }

  body(body: object) {
    this.apiBody = body;
    return this;
  }

  getUrl() {
    const url = new URL(`${this.url ?? this.defaultBaseUrl}${this.apiHeaders}`);
    for (const [key, value] of Object.entries(this.queryParams)) {
      url.searchParams.append(key, value);
    }
    console.log(url.toString);
  }
}
