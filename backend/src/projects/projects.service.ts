import { BadGatewayException, Injectable, Logger } from '@nestjs/common';
import { SupabaseClient } from '@supabase/supabase-js';

export type Project = {
  slug: string;
  title: string;
  description: string;
  tags: string[];
  href: string;
};

@Injectable()
export class ProjectsService {
  private readonly logger = new Logger(ProjectsService.name);

  constructor(private readonly supabase: SupabaseClient) {}

  async findAll(): Promise<Project[]> {
    const { data, error } = await this.supabase
      .from('projects')
      .select('slug, title, description, tags, href')
      .order('sort_order')
      .order('created_at', { ascending: false });

    if (error) {
      // Log the detail here; callers only learn that the upstream failed.
      this.logger.error(`Could not load projects: ${error.message}`);
      throw new BadGatewayException('Could not load projects');
    }
    return data;
  }
}
