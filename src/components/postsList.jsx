import { useSelector, useDispatch } from "react-redux";
import { incrementLikes } from "../redux/postSlice";
import { selectAll } from "./selectors";

export const PostsList = () => {
  const dispatch = useDispatch();
  const posts = useSelector(selectAll);
  return (
    <ul>
      {posts.map((post) => (
        <li key={post.id}>
          {post.title}
          {post.likes}
          <button
            type="button"
            onClick={() => {
              dispatch(incrementLikes(post.id));
            }}
          >
            Like
          </button>
        </li>
      ))}
    </ul>
  );
};
