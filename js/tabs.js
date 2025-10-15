class Tabs {
	constructor(selector) {
		this.container = document.querySelector(selector);
		this.buttons = this.container.querySelectorAll('.tabs__buttons-btn');
		this.items = this.container.querySelectorAll('.tabs__item');
		this.empty = this.container.querySelector('.tabs__empty');

		this.init();
	}

	init() {
		this.items.forEach(item => item.classList.add('show-tab'))

		this.buttons.forEach(btn => {
			btn.addEventListener('click', () => this.onTabClick(btn))
		});
	}


	onTabClick(btn) {
		this.buttons.forEach(b => b.classList.remove('active'));
		btn.classList.add('active');

		const tabsCategory = btn.dataset.category
		this.filterItems(tabsCategory)
	}

	filterItems(category) {

		let tabsVisible = false;

		this.items.forEach(item => {
			const itemCategory = item.dataset.category

			if (category === 'all' || itemCategory === category) {
				item.classList.add('show-tab')
				tabsVisible = true;
			} else {
				item.classList.remove('show-tab')
			}
		})

		if (tabsVisible === false) {
			this.empty.classList.add('show-tab-message');
		} else {
			this.empty.classList.remove('show-tab-message');
		}
	}
}

export default Tabs