import { normalize, schema } from "normalizr";

const posts = [
  {
    id: 1,
    title: "react",
    author: {
      id: 101,
      name: "dima",
    },
  },
  {
    id: 2,
    title: "redux",
    author: {
      id: 101,
      name: "dima",
    },
  },
];

const authorsEntity = new schema.Entity("authors");
const postsEntity = new schema.Entity("posts", { author: authorsEntity });

const normalizedData = normalize(posts, [postsEntity]);

// {
//     entities: {
//         authors: {
//             101: {
//                 id: 101,
//                     name: "dima"
//             }
//         }
//         posts: {
//             1: {
//                   id: 1,
//     title: "react",
//     author: {
//       id: 101,
//       name: "dima",
//     },
//             }

//             2: {
//                 id: 2,
//     title: "redux",
//     author: {
//       id: 101,
//       name: "dima",
//     },
//             }
//         }
//         ids: [1, 2];
//     }

// }


const response = await fetch("/posts")
const posts = await response.json();
const normalized = normalize(posts, [postsEntity]);
dispatch(postLoad(normalized));

const post = state.entities.posts[1];
const author = state.entities.authors[1];

state.entities.authors[101].name = "Antonio"