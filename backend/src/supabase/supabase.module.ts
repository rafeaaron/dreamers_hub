import { Module } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { createClient, SupabaseClient } from '@supabase/supabase-js';

@Module({
  providers: [
    {
      provide: SupabaseClient,
      inject: [ConfigService],
      useFactory: (config: ConfigService) =>
        createClient(
          config.getOrThrow<string>('SUPABASE_URL'),
          config.getOrThrow<string>('SUPABASE_PUBLISHABLE_KEY'),
          { auth: { persistSession: false, autoRefreshToken: false } },
        ),
    },
  ],
  exports: [SupabaseClient],
})
export class SupabaseModule {}
