export const Likebtn = ({ like, setLike }) => {
  return (
    <>
      <p onClick={() => inclike()}>like</p>
      <p>like: {like}</p>
    </>
  );
};
