"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Avatar } from "../../../shared/ui/avatar";
import type { DirectMessageListProps } from "./direct-message-list.types";
import styles from "./workspace-sidebar.module.scss";

export function DirectMessageList({
  workspaceId,
  conversations,
}: DirectMessageListProps) {
  const pathname = usePathname();

  return (
    <section
      className={styles.directMessages}
      aria-labelledby="direct-messages-title"
    >
      <div className={styles.sectionHeader}>
        <h3 className={styles.sectionTitle} id="direct-messages-title">
          Личные сообщения
        </h3>
        <button
          className={styles.sectionAction}
          type="button"
          aria-label="Начать личную переписку"
        >
          <span aria-hidden>+</span>
        </button>
      </div>

      <ul className={styles.directMessageList}>
        {conversations.map(({ id, participantName, avatarUrl }) => {
          const href = `/${workspaceId}/dm/${id}`;

          return (
            <li key={id}>
              <Link
                className={styles.directMessageLink}
                data-active={pathname === href || undefined}
                href={href}
              >
                <Avatar
                  name={participantName}
                  src={avatarUrl}
                  size="sm"
                />
                <span className={styles.directMessageName}>
                  {participantName}
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
