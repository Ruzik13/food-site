document.addEventListener('DOMContentLoaded', () => {
    const burgerBtn = document.querySelector('.burger-btn');
    const nav = document.querySelector('.nav');
    const body = document.body;

    const FOODS = [
        {
            name:  'Asian food',
            count: '8 481',
            url:  'public/asian.svg',
        },
        {
            name:  'European food',
            count: '2 481',
            url:  'public/european.svg',
        },
        {
            name:  'Mediterranean food',
            count: '1 834',
            url:  'public/mediterranean.svg',
        },
        {
            name:  'Latin American food',
            count: '1 481',
            url:  'public/latin_american.svg',
        },
        {
            name:  'Middle Eastern food',
            count: '781',
            url:  'public/middle_eastern.svg',
        },
    ];

    const RESTAURANTS = [
        {
            flag: "public/us.png",
            country: "United States (34260 locations)",
        },
        {
            flag: "public/canada.png",
            country: "Canada (2696 locations)",
        },
        {
            flag: "public/spain.png",
            country: "Spain (271 locations)",
        },
        {
            flag: "public/poland.png",
            country: "Poland (214 locations)",
        },
        {
            flag: "public/el-salvador.png",
            country: "El Salvador (212 locations)",
        },
        {
            flag: "public/australia.png",
            country: "Australia (184 locations)",
        },
        {
            flag: "public/switzerland.png",
            country: "Switzerland (153 locations)",
        },
        {
            flag: "public/hong-kong.png",
            country: "Hong Kong (152 locations)",
        },
        {
            flag: "public/romania.png",
            country: "Romania (150 locations)",
        },
        {
            flag: "public/austria.png",
            country: "Austria (131 locations)",
        },
    ]
    
    burgerBtn.addEventListener('click', () => {
        nav.classList.toggle('active');
        burgerBtn.classList.toggle('active');
        body.classList.toggle('menu-open');
        
        const isExpanded = nav.classList.contains('active');
        burgerBtn.setAttribute('aria-expanded', isExpanded);
    });
    
    document.querySelectorAll('.nav--link').forEach(link => {
        link.addEventListener('click', () => {
            if (window.innerWidth <= 426) {
                nav.classList.remove('active');
                burgerBtn.classList.remove('active');
                body.classList.remove('menu-open');
                burgerBtn.setAttribute('aria-expanded', 'false');
            }
        });
    });
    
    document.addEventListener('click', (e) => {
        if (window.innerWidth <= 426 && 
            body.classList.contains('menu-open') && 
            !nav.contains(e.target) && 
            !burgerBtn.contains(e.target)) {
            
            nav.classList.remove('active');
            burgerBtn.classList.remove('active');
            body.classList.remove('menu-open');
            burgerBtn.setAttribute('aria-expanded', 'false');
        }
    });
    
    window.addEventListener('resize', () => {
        if (window.innerWidth > 426) {
            nav.classList.remove('active');
            burgerBtn.classList.remove('active');
            body.classList.remove('menu-open');
            burgerBtn.setAttribute('aria-expanded', 'false');
        }
    });

    const foodsArea = document.querySelector('.foods-area');

    FOODS.forEach(food => {
        const foodCard = document.createElement('div');
        foodCard.className = 'food-card';
        foodCard.innerHTML = `
            <img src="${food.url}" class="food-card--image" alt="food_img">
            <span class="food-card--name">${food.name}</span>
            <span class="food-card--count">${food.count}</span>
        `;
        foodsArea.appendChild(foodCard);
    });

    const countriesCollumns = document.querySelectorAll('.countries--collumn');
    countriesCollumns.forEach(collumn => {
        RESTAURANTS.forEach(restaurant => {
            const countryInfo = document.createElement('span');
            countryInfo.className = 'countries--info';
            countryInfo.innerHTML = `
                <img src="${restaurant.flag}" class="country-flag" alt="country-flag">
                ${restaurant.country}
            `;
            collumn.appendChild(countryInfo);
        })
    })

    const contactButton = document.querySelector('.contact--button');
    const contactForm = document.querySelector('.contact');
    const contactInputs = document.querySelectorAll('.contact--input');
    
    function validateEmail(email) {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return re.test(String(email).toLowerCase());
    }
    
    function validateField(input) {
        const value = input.value.trim();
        const fieldId = input.id;
        const inputContainer = input.closest('.contact--input');
        const errorParagraph = inputContainer.querySelector('p');
        
        inputContainer.classList.remove('contact--input__error');
        
        if (fieldId === 'email') {
            if (!value) {
                showError(inputContainer, errorParagraph, 'Email is required');
                return false;
            } else if (!validateEmail(value)) {
                showError(inputContainer, errorParagraph, 'Please enter a valid email');
                return false;
            }
        } else if (fieldId === 'address' || fieldId === 'name') {
            if (!value) {
                const fieldName = fieldId === 'address' ? 'Address' : 'Name of Restaurant';
                showError(inputContainer, errorParagraph, `${fieldName} is required`);
                return false;
            }
        }
        
        hideError(inputContainer, errorParagraph);
        return true;
    }
    
    function showError(container, errorParagraph, message) {
        container.classList.add('contact--input__error');
        if (errorParagraph) {
            errorParagraph.textContent = message;
        }
    }
    
    function hideError(container, errorParagraph) {
        container.classList.remove('contact--input__error');
        if (errorParagraph) {
            errorParagraph.textContent = '';
        }
    }
    
    function validateForm() {
        let isValid = true;
        
        const requiredFields = ['email', 'address', 'name'];
        requiredFields.forEach(fieldId => {
            const input = document.getElementById(fieldId);
            if (!validateField(input)) {
                isValid = false;
            }
        });
        
        const aboutField = document.getElementById('about');
        if (aboutField.value.trim().length > 0 && !validateField(aboutField)) {
            isValid = false;
        }
        
        return isValid;
    }
    
    contactButton.addEventListener('click', (e) => {
        e.preventDefault();
        
        if (validateForm()) {
            contactForm.reset();
            
            contactInputs.forEach(container => {
                container.classList.remove('contact--input__error');
                const errorParagraph = container.querySelector('p');
                if (errorParagraph) {
                    errorParagraph.textContent = '';
                    errorParagraph.style.display = 'none';
                }
            });
        }
    });
    
    contactInputs.forEach(container => {
        const input = container.querySelector('input, textarea');
        if (input) {
            input.addEventListener('blur', () => {
                validateField(input);
            });
            
            input.addEventListener('input', () => {
                const inputContainer = input.closest('.contact--input');
                const errorParagraph = inputContainer.querySelector('p');
                
                if (input.value.trim()) {
                    hideError(inputContainer, errorParagraph);
                }
            });
        }
    });
});