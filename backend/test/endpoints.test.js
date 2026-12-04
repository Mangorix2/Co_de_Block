const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { after, before, test } = require('node:test');

// Die Tests verwenden eine eigene Datenbank und ändern nicht die echte block.db.
const tempDir = fs.mkdtempSync(path.join(os.tmpdir(), 'co-de-block-api-'));
const originalDbPath = process.env.DB_PATH;
process.env.DB_PATH = path.join(tempDir, 'test.db');

const { app, db } = require('../index');

let server;
let baseUrl;

before(async () => {
    // Port 0 lässt das Betriebssystem einen freien Port auswählen.
    server = await new Promise((resolve) => {
        const listener = app.listen(0, () => resolve(listener));
    });
    baseUrl = `http://127.0.0.1:${server.address().port}`;
});

after(async () => {
    // Server, Datenbank und temporäre Dateien nach den Tests aufräumen.
    if (server) {
        await new Promise((resolve, reject) => {
            server.close((err) => err ? reject(err) : resolve());
        });
    }

    await new Promise((resolve, reject) => {
        db.close((err) => err ? reject(err) : resolve());
    });

    if (originalDbPath === undefined) {
        delete process.env.DB_PATH;
    } else {
        process.env.DB_PATH = originalDbPath;
    }
    fs.rmSync(tempDir, { recursive: true, force: true });
});

async function request(endpoint, options) {
    return fetch(`${baseUrl}${endpoint}`, options);
}

test('GET /health reports that the backend is running', async () => {
    const response = await request('/health');

    assert.equal(response.status, 200);
    assert.equal(
        await response.text(),
        `HEALTHY: Backend running on Port: ${server.address().port}`
    );
});

test('GET /getBlocks returns blocks unlocked at the requested level', async () => {
    const response = await request('/getBlocks?currentLevel=1');

    assert.equal(response.status, 200);
    assert.deepEqual(
        (await response.json()).map(({ block }) => block),
        ['forward', 'backward', 'left', 'right']
    );
});

test('GET /getBlocks rejects a non-positive or non-integer level', async () => {
    const response = await request('/getBlocks?currentLevel=1.5');

    assert.equal(response.status, 400);
    assert.deepEqual(await response.json(), {
        error: 'currentLevel muss eine positive ganze Zahl sein'
    });
});

test('GET /getGrid returns the requested level', async () => {
    const response = await request('/getGrid?currentLevel=1');
    const [grid] = await response.json();

    assert.equal(response.status, 200);
    assert.equal(grid.lvl, 1);
    assert.equal(grid.height, 5);
    assert.equal(grid.width, 5);
    assert.equal(grid.goal, '5x5');
});

test('GET /getGrid returns 404 when the level does not exist', async () => {
    const response = await request('/getGrid?currentLevel=99');

    assert.equal(response.status, 404);
    assert.deepEqual(await response.json(), {
        error: 'Kein Grid für dieses Level gefunden'
    });
});

test('GET /getGrid rejects an invalid level', async () => {
    const response = await request('/getGrid?currentLevel=0');

    assert.equal(response.status, 400);
    assert.deepEqual(await response.json(), {
        error: 'currentLevel muss eine positive ganze Zahl sein'
    });
});

test('POST /codeExec converts blocks and expands repeated instructions', async () => {
    const response = await request('/codeExec', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
            blocks: [
                { type: 'move_forward', steps: 3 },
                { type: 'turn', degrees: 90 },
                {
                    type: 'repeat',
                    times: 2,
                    body: [{ type: 'move_forward', steps: 1 }]
                }
            ]
        })
    });

    assert.equal(response.status, 200);
    assert.deepEqual(await response.json(), {
        instructions: [
            'move_forward(3)',
            'turn(90)',
            'move_forward(1)',
            'move_forward(1)'
        ]
    });
});
