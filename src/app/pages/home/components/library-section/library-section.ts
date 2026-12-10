import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';

import { LIBRARY_GROUPS } from '../../../../core/data/site-content';
import { DownloadCard } from '../../../../shared/download-card/download-card';
import { SectionHeading } from '../../../../shared/section-heading/section-heading';

@Component({
  selector: 'app-library-section',
  imports: [DownloadCard, SectionHeading],
  templateUrl: './library-section.html',
  styleUrl: './library-section.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LibrarySection {
  protected readonly provincialExpanded = signal(false);
  protected readonly libraryGroups = computed(() =>
    LIBRARY_GROUPS.map((group) => {
      const collapsible = group.title === 'Normativa provincial' && group.items.length > 3;
      return {
        ...group,
        collapsible,
        items: collapsible && !this.provincialExpanded() ? group.items.slice(0, 3) : group.items,
      };
    }),
  );

  protected toggleProvincial(): void {
    this.provincialExpanded.update((expanded) => !expanded);
  }
}
