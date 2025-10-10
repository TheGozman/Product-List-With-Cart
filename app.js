const incrementIcons = document.querySelectorAll(`.inc`);
const decrementIcons = document.querySelectorAll(`.dec`);
const addBtn = document.querySelectorAll(`.add`);
const addBtnTwo = document.querySelectorAll(`.add__two`);
const qty = document.querySelectorAll(`.qty`);
const dessertImg = document.querySelectorAll(`.dessert`);
const sections = document.querySelectorAll(`section`);
const cartList = document.querySelector(`ul`);
const footerPrice = document.querySelector(`.footer__price`);
const cart = document.querySelector(`.cart`);
const cartDes = document.querySelector(`.cart__des--num`);
const loadedCart = document.querySelector(`.loaded__cart`);
const emptyCart = document.querySelector(`.empty__cart`);
const cartListContainer = document.querySelector(`.cart__ul`);
const confirmedList = document.querySelector(`.confirmed__list`);
const aside = document.querySelector(`aside`);
const backdrop = document.querySelector(`.backdrop`);
const confirmButton = document.querySelector(`.confirm__order`);
const totalNum = document.querySelector(`.total__number`);
const newOrder = document.querySelector(`.new__order`);

///////////////////////////////////////////////

const updateCartItems = () => {
    const allQty = cartListContainer.querySelectorAll(`.quantity`);
    const allTotals = cartListContainer.querySelectorAll(`.total__price`);

    const qtys = [];
    const totals = [];
    allQty.forEach(qty => {
        qtys.push(parseFloat(qty.textContent));
    })

    allTotals.forEach(total => {
        totals.push(parseFloat(total.textContent.split(``).slice(1).join(``)));
    })
    const sumOfqtys = qtys.reduce((cur, prev) => {
        return cur + prev;
    }, 0)

    const sumOfTotals = totals.reduce((cur, prev) => {
        return cur + prev;
    }, 0)

    if (sumOfTotals > 0) {
        cartDes.textContent = sumOfqtys;
        footerPrice.textContent = `$${sumOfTotals.toFixed(2)}`;
    } else {
        emptyCart.style.display = `block`;
        loadedCart.style.display = `none`;
    }
}

const displayConfirmedItems = () => {
    setTimeout(() => {
        aside.style.display = `block`;
        backdrop.style.display = `block`;
        document.querySelector(`.main__h1`).scrollIntoView({ behavior: `instant`, block: `end` });
        document.querySelector(`body`).style.overflow = `hidden`;
    }, 2000);
}

const removeConfirmedItems = () => {
    aside.style.display = `none`;
    backdrop.style.display = `none`;
    const confirmedItems = document.querySelectorAll(`.confirmed__item`);
    confirmedItems.forEach(item => {
        item.remove();
    })
    document.querySelector(`body`).style.overflow = `auto`;
}

const cartShow = () => {
    loadedCart.style.display = `block`;
    emptyCart.style.display = `none`;
}

const cartHide = () => {
    loadedCart.style.display = `none`;
    emptyCart.style.display = `block`;
}

addBtn.forEach(btn => {
    const btnClass = btn.getAttribute(`class`).split(` `)[1];
    const quantity = btn.parentElement.children[2].children[1].textContent;
    const itemName = btn.parentElement.parentElement.children[2].textContent;
    const itemPrice = btn.parentElement.parentElement.children[3].textContent;
    const totalPrice = parseFloat(itemPrice.split(``).slice(1).join(``)) * quantity;

    btn.addEventListener(`click`, () => {
        const myBtn = btnClass;
        const newItem = document.createElement(`li`);
        if (myBtn === btnClass) {
            btn.style.transform = `translate(-50%) rotateX(90deg)`;
            btn.nextElementSibling.style.transform = `translate(-50%) rotateX(0deg)`;
            btn.previousElementSibling.children[2].style.border = `2.5px solid hsl(14, 86%, 42%)`;
        }

        newItem.innerHTML = `<div class="list__item">
                            <p>${itemName}</p>
                            <div class="pricing">
                                <div class="quantity">${quantity}x</div>
                                <div class="price">
                                    <span class="inner__price">@ ${itemPrice}</span>
                                    <div class="total__price">$${totalPrice.toFixed(2)}</div>
                                </div>
                            </div>
                        </div>
                        <img class="remove__item" src="Images/icon-remove-item.svg" alt="Remove Button"></img>`;
        cartListContainer.append(newItem);
        cartShow();
        updateCartItems();
    })
})

decrementIcons.forEach(decrementIcon => {
    decrementIcon.addEventListener(`mouseover`, () => {
        decrementIcon.src = `Images/icon-decrement-quantity-hover.svg`;
        decrementIcon.style.backgroundColor = `#FFF`;
    });

    decrementIcon.addEventListener(`mouseout`, () => {
        decrementIcon.src = `Images/icon-decrement-quantity.svg`;
        decrementIcon.style.backgroundColor = `hsl(14, 86%, 42%)`;
    });

    decrementIcon.addEventListener(`click`, () => {
        // const parentClass = decrementIcon.parentElement.getAttribute(`class`).split(` `)[1];
        const quantity = parseFloat(decrementIcon.nextElementSibling.textContent);
        const desName = decrementIcon.parentElement.parentElement.parentElement.children[2].textContent;
        const cartItems = document.querySelectorAll(`li`);

        if (quantity > 1) {
            decrementIcon.nextElementSibling.textContent = quantity - 1;
            cartItems.forEach(item => {
                decrementIcon.nextElementSibling.textContent = quantity - 1;
                const itemName = item.querySelector(`p`).textContent;
                const itemQty = item.querySelector(`.quantity`);
                const itemPrice = parseFloat(item.querySelector(`.inner__price`).textContent.split(``).slice(3).join(``)).toFixed(2);
                const itemTotal = item.querySelector(`.total__price`);
                const displayTotal = (quantity - 1) * parseFloat(itemPrice);
                if (itemName === desName) {
                    itemQty.textContent = `${quantity - 1}x`;
                    itemTotal.textContent = `$${displayTotal.toFixed(2)}`;
                }
            })
        }

        requestAnimationFrame(updateCartItems());
    })
})



incrementIcons.forEach(incrementIcon => {
    incrementIcon.addEventListener(`mouseover`, () => {
        incrementIcon.src = `Images/icon-increment-quantity-hover.svg`;
        incrementIcon.style.backgroundColor = `#FFF`;
    });

    incrementIcon.addEventListener(`mouseout`, () => {
        incrementIcon.src = `Images/icon-increment-quantity.svg`;
        incrementIcon.style.backgroundColor = `hsl(14, 86%, 42%)`;
    });

    incrementIcon.addEventListener(`click`, () => {
        // const parentClass = incrementIcon.parentElement.getAttribute(`class`).split(` `)[1];
        const quantity = parseFloat(incrementIcon.previousElementSibling.textContent);
        const desName = incrementIcon.parentElement.parentElement.parentElement.children[2].textContent;
        const cartItems = document.querySelectorAll(`li`);


        cartItems.forEach(item => {
            incrementIcon.previousElementSibling.textContent = quantity + 1;
            const itemName = item.querySelector(`p`).textContent;
            const itemQty = item.querySelector(`.quantity`);
            const itemPrice = parseFloat(item.querySelector(`.inner__price`).textContent.split(``).slice(3).join(``)).toFixed(2);
            const itemTotal = item.querySelector(`.total__price`);
            const displayTotal = (quantity + 1) * parseFloat(itemPrice);
            if (itemName === desName) {
                itemQty.textContent = `${quantity + 1}x`;
                itemTotal.textContent = `$${displayTotal.toFixed(2)}`;
            }
        })

        requestAnimationFrame(updateCartItems());
    })
})

cartListContainer.addEventListener(`mouseover`, (evt) => {
    if (evt.target.className === `remove__item`) {
        evt.target.src = `Images/icon-remove-item-hover.svg`;
        evt.target.style.border = `1px solid #000`;
    }
})

cartListContainer.addEventListener(`mouseout`, (evt) => {
    if (evt.target.className === `remove__item`) {
        evt.target.src = `Images/icon-remove-item.svg`;
        evt.target.style.border = `1px solid #CAAFA7`;
    }
})

cartListContainer.addEventListener(`click`, (evt) => {
    const cartItem = cartListContainer.querySelector(`p`).textContent;
    if (evt.target.className === `remove__item`) {
        evt.target.parentElement.remove();
        updateCartItems();
        dessertImg.forEach(img => {
            const imgName = img.parentElement.parentElement.parentElement.children[2].textContent;
            if (imgName === cartItem) {
                img.parentElement.parentElement.children[1].style.transform = `translate(-50%) rotateX(0deg)`;
                img.parentElement.parentElement.children[2].style.transform = `translate(-50%) rotateX(90deg)`;
                img.parentElement.parentElement.children[2].children[1].textContent = 1;
                img.style.border = ``;
            }
        })
    }
})

confirmButton.addEventListener(`click`, () => {
    document.querySelectorAll(`li`).forEach(item => {
        const itemName = item.querySelector(`p`).textContent;
        const itemQty = item.querySelector(`.quantity`).textContent;
        const itemPrice = item.querySelector(`.inner__price`).textContent;
        const itemTotal = item.querySelector(`.total__price`).textContent;
        let itemImg = ``;
        dessertImg.forEach(img => {
            const imgAttr = img.getAttribute(`ALT`);
            const imgSrc = img.getAttribute(`SRC`);
            if (imgAttr === itemName) {
                const splitImg = imgSrc.split(`-`);
                const modImg = splitImg.slice(0, splitImg.length - 1).join(`-`);
                itemImg = modImg + `-thumbnail.jpg`;
            }
        })

        const newConfirmedItem = document.createElement(`div`);
        newConfirmedItem.classList.add(`confirmed__item`);
        newConfirmedItem.innerHTML = `<div class="confirmed__div">
                            <img src="${itemImg}" alt="Image Thumbnail">
                            <div class="list__sub">
                                <div class="dessert__detail">
                                    <h2>${itemName}</h2>
                                    <div class="bottom">
                                        <div class="quantity__two">${itemQty}</div>
                                        <div class="price__two">${itemPrice}</div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div class="total__price__two">${itemTotal}</div>`;
        document.querySelector(`.order__total`).insertAdjacentElement(`beforebegin`, newConfirmedItem);
    })
    totalNum.textContent = footerPrice.textContent;
    displayConfirmedItems();
})

newOrder.addEventListener("click", () => {
    removeConfirmedItems();

    // Small delay to allow repaint after hiding the modal
    requestAnimationFrame(() => {
        const listItem = document.querySelectorAll("li");
        const cartNum = document.querySelector(".cart__des--num");
        cartNum.textContent = 0;
        footerPrice.textContent = `$${0.00}`;
        listItem.forEach(item => item.remove());
        cartHide();

        const allImages = document.querySelectorAll(".dessert");
        allImages.forEach(img => {
            img.style.border = "none";
            const btn = img.parentElement.nextElementSibling;
            const secondBtn = img.parentElement.parentElement.children[2];

            secondBtn.querySelector(`p`).textContent = 1;
            btn.style.willChange = "transform";
            secondBtn.style.willChange = "transform";

            requestAnimationFrame(() => {
                void btn.offsetHeight;
                void secondBtn.offsetHeight;
            
                btn.style.transform = "rotateX(0deg) translateX(-50%)";
                secondBtn.style.transform = "rotateX(-90deg) translateX(-50%)";
            
                setTimeout(() => {
                    const qtyText = secondBtn.querySelector("p");
                    if (qtyText) qtyText.textContent = 1;
                }, 50);
            });
        });
    });
});







