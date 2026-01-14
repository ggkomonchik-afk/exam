let addBtn = document.querySelector('.add-btn')
let genreInput = document.querySelector('.genre-input')
let ratingInput = document.querySelector('.rating-input')
let imageInput = document.querySelector('.image-input')
let titleInput = document.querySelector('.title-input')
let movieList = document.querySelector('.movie-list')

addBtn.addEventListener('click', () => {
  if (
    titleInput.value === '' ,
    genreInput.value === '' ,
    ratingInput.value === ''
  ) return

  let movie = document.createElement('div')
  movie.className = 'movie'

  let img = document.createElement('img')
  img.src = imageInput.value

  let info = document.createElement('div')
  info.className = 'movie-info'

  let title = document.createElement('p')
  title.textContent = titleInput.value

  let text = document.createElement('div')
  text.textContent = genreInput.value + ' Рейтинг: ' + ratingInput.value

  info.append(title, text)

  let rating = document.createElement('span')
  rating.className = 'rating'
  rating.textContent = ratingInput.value

  if (ratingInput.value >= 8) {
    rating.classList.add('green')
  } else if (ratingInput.value >= 5) {
    rating.classList.add('yellow')
  } else {
    rating.classList.add('red')
  }

  let del = document.createElement('button')
  del.className = 'delete'
  del.textContent = 'Удалить'

  let key = Math.round(Math.random() * 100000)
  movie.key = key

  del.addEventListener('click', () => {
    movie.remove()
    localStorage.removeItem(movie.key)
  })

  movie.append(img, info, rating, del)
  movieList.append(movie)

  localStorage.setItem(movie.key, titleInput.value + ',' + genreInput.value + ',' + ratingInput.value + ',' + imageInput.value)

  titleInput.value = ''
  genreInput.value = ''
  ratingInput.value = ''
  imageInput.value = ''
})

// localStorage.removeItem('')