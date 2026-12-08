import { INestApplication } from '@nestjs/common';
import { Test } from '@nestjs/testing';
import { SupabaseClient } from '@supabase/supabase-js';
import request from 'supertest';
import { App } from 'supertest/types.js';
import { AppModule } from '../src/app.module.js';
import { configureApp } from '../src/configure-app.js';

const project = {
  slug: 'one',
  title: 'One',
  description: 'First',
  tags: ['UI'],
  href: '#',
};

describe('API (e2e)', () => {
  let app: INestApplication<App>;
  // Stands in for the final .order() call of the query.
  let result: { data: unknown; error: { message: string } | null };

  beforeEach(async () => {
    process.env.CORS_ORIGINS = 'https://allowed.example';
    const query = {
      select: () => query,
      order: (_column: string, options?: object) =>
        options ? Promise.resolve(result) : query,
    };

    const moduleFixture = await Test.createTestingModule({
      imports: [AppModule],
    })
      .overrideProvider(SupabaseClient)
      .useValue({ from: () => query })
      .compile();

    app = moduleFixture.createNestApplication({ logger: false });
    configureApp(app);
    await app.init();
  });

  afterEach(async () => {
    await app.close();
  });

  it('GET /health', () => {
    return request(app.getHttpServer())
      .get('/health')
      .expect(200, { status: 'ok' });
  });

  it('GET /projects returns the rows', () => {
    result = { data: [project], error: null };
    return request(app.getHttpServer()).get('/projects').expect(200, [project]);
  });

  it('GET /projects answers 502 without leaking the database error', async () => {
    result = { data: null, error: { message: 'secret detail' } };
    const response = await request(app.getHttpServer())
      .get('/projects')
      .expect(502);
    expect(response.text).not.toContain('secret detail');
  });

  it('allows only configured origins', async () => {
    const allowed = await request(app.getHttpServer())
      .get('/health')
      .set('Origin', 'https://allowed.example');
    const other = await request(app.getHttpServer())
      .get('/health')
      .set('Origin', 'https://other.example');

    expect(allowed.headers['access-control-allow-origin']).toBe(
      'https://allowed.example',
    );
    expect(other.headers['access-control-allow-origin']).toBeUndefined();
  });
});
