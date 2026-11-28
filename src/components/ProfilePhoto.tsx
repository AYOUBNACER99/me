import { config } from "../config";
import { withBase } from "../utils/basePath";
import "./styles/ProfilePhoto.css";

const ProfilePhoto = () => {
  return (
    <section className="profile-section" id="profile" aria-label="Profile photo">
      <div className="profile-container section-container">
        <figure className="profile-card">
          <img
            src={withBase("/images/AYOUBPHOTO.jpeg")}
            alt={`${config.developer.fullName} profile photo`}
            loading="lazy"
            decoding="async"
          />
          <figcaption>
            <span>{config.developer.fullName}</span>
            <small>{config.developer.title}</small>
          </figcaption>
        </figure>
      </div>
    </section>
  );
};

export default ProfilePhoto;
