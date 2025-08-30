import { env, createExecutionContext, waitOnExecutionContext, SELF } from 'cloudflare:test';
import { beforeAll, it } from 'vitest';

beforeAll(async () => {
	// await env.MY_DB.prepare('CREATE TABLE IF NOT EXISTS users (id INTEGER PRIMARY KEY, name TEXT)').run();
});

it('db', async () => {
	console.log('Testing database...');
});
