class ApiResponse {
  constructor(statusCode, success, message, data, meta) {
    this.statusCode = statusCode;
    this.success = success;
    this.message = message;
    this.data = data;
    this.meta = meta;
  }
  send(res) {
    let response = {};
    if (this.data) {
      response.data = this.data;
    }
    if (this.meta) {
      response.meta = this.meta;
    }
    response.message = this.message;
    response.success = this.success;
    return res.status(this.statusCode).json({
      response,
    });
  }
}

export default ApiResponse;
