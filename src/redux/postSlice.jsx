import { createSlice, createEntityAdapter } from "@reduxjs/toolkit";

const initialState = {
  posts: [
    {
      id: 1,
      title: "Banana",
      likes: 0,
    },
    {
      id: 2,
      title: "Pomidor",
      likes: 0,
    },
  ],
};

const postSlice = createSlice({
  name: "posts",
  initialState,
  reducers: {
    incrementLikes(state, action) {
      const post = state.posts.find((post) => post.id === action.payload);
      if (post) {
        post.likes += 1;
      }
    },
  },
});

export const incrementLikes = postSlice.actions;
export default postSlice.reducer;

export const postsAdapter = createEntityAdapter();

const initialState = postsAdapter.setAll(postsAdapter.getInitialState(), [
  {
    id: 1,
    title: "Banana",
    likes: 0,
  },
  {
    id: 2,
    title: "Pomidor",
    likes: 0,
  },
]);

const postsSlice = createSlice({
  name: "posts",
  initialState,
  reducers: {
    incrementLikes(state, action) {
      const post = state.entities[action.payload];
      if (post) {
        post.likes += 1;
      }
    },
  },
});

// posts: {
//    ids: [1, 2],
//     entities: {
//        1: {
//           id: 1,
//            title: "Banana",
//            likes: 0
//         },
//         2: {
//            id: 2,
//            title: "Pomidor",
//            likes: 0
//         }
//      }
// }
