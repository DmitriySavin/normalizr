import { useSelector } from "react-redux"
import { postsAdapter } from "../redux/postSlice"


export const { selectAll, selectById, selectIds } = postAdapter.getSelectors(state => state.posts)

const posts = useSelector(selectAll);

const post = useSelector(state => selectById(state, id));

const postsId = useSelector(selectIds)