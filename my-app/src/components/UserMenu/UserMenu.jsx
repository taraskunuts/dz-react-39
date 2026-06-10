import PropTypes from "prop-types";

export default function UserMenu({ email, onLogout }) {
  return (
    <div>
      <p>{email}</p>
      <button onClick={onLogout}>Logout</button>
    </div>
  );
}

UserMenu.propTypes = {
  email: PropTypes.string.isRequired,
  onLogout: PropTypes.func.isRequired,
};