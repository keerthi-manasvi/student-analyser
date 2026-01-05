import axios from 'axios';
import FormData from 'form-data';
import { config } from '../config.js';

export async function parsePdf(file) {
  const fd = new FormData();
  fd.append('file', file.buffer, { filename: file.originalname });
  const { data } = await axios.post(`${config.mlServiceUrl}/parse-pdf`, fd, { headers: fd.getHeaders() });
  return data;
}
