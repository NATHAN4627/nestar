import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication } from '@nestjs/common';
import type { Server } from 'node:http';
import request from 'supertest';
import { NestarBatchModule } from './../src/nestar-batch.module.js';

describe('NestarBatchController (e2e)', () => {
	let app: INestApplication<Server>;

	beforeEach(async () => {
		const moduleFixture: TestingModule = await Test.createTestingModule({
			imports: [NestarBatchModule],
		}).compile();

		app = moduleFixture.createNestApplication();
		await app.init();
	});

	it('/ (GET)', () => {
		return request(app.getHttpServer()).get('/').expect(200).expect('Hello Nestar batch server!');
	});

	afterEach(async () => {
		await app.close();
	});
});
