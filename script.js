        const form = document.getElementById("myForm");
        const submitBtn = document.querySelector(".submitBtn");
        const bookContainer = document.querySelector(".bookContainer");
        const library = [];
        function book (title,author,pages,state){
           this.title = title;
           this.author = author;
           this.pages = pages;
           this.state = state;
           }
        function  addBookToLibrary(title,author,pages,state) {          
             let newBook = new book (title,author,pages,state);
             newBook.id = crypto.randomUUID();
             library.push(newBook);
            }
        function display (library){
             bookContainer.innerHTML="";
           for(let i =0 ; i< library.length; i++){
              const bookElement = document.createElement("div");
              bookElement.classList.add("book");
              bookContainer.appendChild(bookElement);
              
              const title = document.createElement("p");
              title.textContent = `title: ${library[i].title}`;
              bookElement.appendChild(title);

              const author = document.createElement("p");
              author.textContent = `author: ${library[i].author}`;
              bookElement.appendChild(author);

              const pages = document.createElement("p");
              pages.textContent = `pages: ${library[i].pages}`;
              bookElement.appendChild(pages);

              const state = document.createElement("p");
              state.textContent = `state: ${library[i].state}`;
              bookElement.appendChild(state);

              const removeBtn = document.createElement("button");
              removeBtn.textContent = "Remove";
              removeBtn.classList.add("removeBtn");
              bookElement.appendChild(removeBtn);

              const readBtn = document.createElement("button");
              readBtn.textContent = "read";
              readBtn.classList.add("readBtn");
              bookElement.appendChild(readBtn);4
              

              removeBtn.addEventListener("click", ()=>{
                        const index = i;
                        library.splice(index,1);
                        display(library);
                    
                })
              readBtn.addEventListener("click", ()=>{
                      library[i].state ="read";
                      console.log(library[i]);
                      display(library);
                    
                }) 
           }
        }
        function refreshForm(){
                form.title.value ="";
                form.author.value ="";
                form.pages.value ="";
                form.state.value ="";
            }
   submitBtn.addEventListener("click",()=>{
               const title = form.title.value;
               const author = form.author.value;
               const pages = form.pages.value;
               const state = form.state.value;
               refreshForm();
             addBookToLibrary(title,author,pages,state);
             display(library);
            })

        
            