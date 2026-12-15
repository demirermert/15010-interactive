/* 15.010 L1 demand curve, run on its own: the lab at the root of the service.
 * The lab itself is in l1.js; the section services mount the same code under /l1 in the price game server. */

import express from 'express';
import { createServer } from 'http';
import { Server } from 'socket.io';
import cors from 'cors';
import QRCode from 'qrcode';
import { mountL1 } from './l1.js';

const PORT = process.env.PORT || 3000;
const app = express();
const http = createServer(app);
mountL1({ app, httpServer: http, base: '', deps: { express, Server, cors, QRCode } });
http.listen(PORT, () => console.log(`L1 demand server listening on ${PORT}`));
