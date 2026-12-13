import { getSortedLinks, type ProfileLink } from '../config/links';
import { LinkButton } from './LinkButton';

interface LinkListProps {
  links?: ProfileLink[];
}

export function LinkList({ links }: LinkListProps) {
  const sortedLinks = getSortedLinks(links);

  return (
    <nav aria-label="Essential links" className="w-full">
      <ul className="m-0 flex list-none flex-col gap-2.5 p-0 sm:gap-3.5">
        {sortedLinks.map((link, index) => (
          <li key={link.id}>
            <LinkButton link={link} index={index} />
          </li>
        ))}
      </ul>
    </nav>
  );
}
