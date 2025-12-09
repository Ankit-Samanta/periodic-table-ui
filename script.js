 let createDiv = (symbol, atomicNumber, name) => {
             let ele = document.createElement("div");
           ele.classList.add("myStyle");
           ele.innerHTML = symbol;
           ele.setAttribute("data-element-name", name);
           ele.setAttribute("data-atomic-number", atomicNumber);
           return ele;
        };
        let mySec = document.getElementById("mainBody");
        for (let i = 1; i <= 50; i++) {
           let myDiv = createDiv(`Elem${i}`, i, `Element ${i}`);
           mySec.append(myDiv);
        }
        mySec.addEventListener('click', () => {
            let myEle = event.target;
            if (myEle.classList.contains("myStyle")) {
                let ato = myEle.getAttribute("data-atomic-number");
                let nam = myEle.getAttribute("data-element-name");
                alert(`Element Name = ${nam} \n Atomic Number = ${ato}`);
            }
        });