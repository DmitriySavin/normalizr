// Без нормализации

const state = {
  posts: [
    {
      id: 1,
      title: "react",
      author: {
        name: "dima",
        id: 101,
      },
    },
    {
      id: 2,
      title: "redux",
      author: {
        name: "dima",
        id: 101,
      },
    },
  ],
};


state.posts.forEach(post => {
    if (post.author.id === 101) {
        post.author.id = "Anton"
    }
})

state.posts.map(post => ({
    ...post, author: post.id === 101 ? {
        ...post.author , name = "Anton"
    } : post.author
}))

// posts => author => user

// comments => author => user




//  після нормалізаціі

const state = {
    posts: {
        byId: {
            1: {
      id: 1,
      title: "react",
      author: 101
            },
            2: {
      id: 2,
      title: "redux",
      author: 101
    },
        }, 
        allId: [1 ,2],   
    },
    authors: {
        byId: {
            101: {
                id: 101,
                name: "dima"
            },
        },
        allId: [101]
    }
}


state.posts.authors.byId[101].name = "anton";

// users: 1

// posts => userId
// comments => userId
// likes => userId