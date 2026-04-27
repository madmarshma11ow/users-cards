export function UserProfile({ user }) {
  return (
    <>
      <div className='user-main'>
        <img
          className='user-main__avatar'
          src={user.avatarUrl}
          alt='user avatar'
        />
        <span className='user-main__name'>{user.name}</span>
      </div>
      <div className='user-footer'>
        <span className='user-footer__mail'>mail: {user.email}</span>
        <span className='user-footer__bio'>bio: {user.bio}</span>
      </div>
    </>
  );
}
