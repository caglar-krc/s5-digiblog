import { newsData } from "./../../resources.js";

const sampleNewsItem = {
  baslik: "örnek başlık",
  tarih: "11 Kasım 2026",
  ilkParagraf: "Örnek paragraf 1",
  ikinciParagraf: "Örnek paragraf 2",
  ucuncuParagraf: "Örnek paragraf 3",
};



function NewsBuilder(sampleNewsItem) {

  const article = document.createElement('div')
  article.classList.add('article')


  const h2 = document.createElement('h2')
  h2.textContent = sampleNewsItem.baslik
  article.appendChild(h2)


  const p = document.createElement('p')
  p.classList.add('date')
  p.textContent = sampleNewsItem.tarih
  article.appendChild(p)



  const paragraflar = [newsData.ilkParagraf, newsData.ikinciParagraf, newsData.ucuncuParagraf]

  for (let i = 0; i < paragraflar.length; i++) {
    const p = document.createElement('p')
    p.textContent = paragraflar[i]
    article.appendChild(p)
  }


  const button = document.createElement('button')
  button.classList.add('expandButton')
  button.textContent = "+"
  article.appendChild(button)

  button.addEventListener('click', () => {
    article.classList.toggle('isOpen')
  })

  return article
}


const articleList = document.querySelector('.articleList')
newsData.forEach(items => {
  articleList.appendChild(NewsBuilder(items))
})
