import { site } from '../config/site';
import ProjectImage from './ProjectImage';
import styles from './Team.module.css';

// The whole team, three equal cards. Shared by the home page and /about so
// the two can never show different people or different roles.
function Team() {
  return (
    <ul className={styles.teamGrid}>
      {site.team.map((member) => (
        <li key={member.id} className={styles.teamCard}>
          <div className={styles.teamPhotoWrap}>
            <ProjectImage
              src={member.photo}
              alt={
                member.photo
                  ? `${member.name}, ${member.role}`
                  : `Photo of ${member.name} coming soon`
              }
              className={styles.teamPhoto}
              width={member.photoWidth}
              height={member.photoHeight}
              silentFallback
            />
          </div>
          <h3 className={styles.teamName}>{member.name}</h3>
          <p className={styles.teamRole}>{member.role}</p>
          <p className={styles.teamLine}>{member.line}</p>
        </li>
      ))}
    </ul>
  );
}

export default Team;
