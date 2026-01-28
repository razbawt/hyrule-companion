// Hyrule Companion - Zelda TotK Fan Site
class HyruleCompanion {
    constructor() {
        this.shrines = [];
        this.builds = [];
        this.recipes = [];
        this.materials = [];
        this.fuseData = {};
        this.userProgress = this.loadProgress();
        
        this.init();
    }

    init() {
        this.bindEvents();
        this.loadData();
        this.updateStats();
        this.renderShrines();
        this.renderBuilds();
        this.renderRecipes();
        this.renderMaterials();
    }

    bindEvents() {
        // Navigation
        document.querySelector('.hamburger').addEventListener('click', this.toggleMobileMenu);
        document.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', (e) => this.handleNavigation(e));
        });

        // Fuse calculator
        document.getElementById('base-item').addEventListener('change', this.updateFusePreview.bind(this));
        document.getElementById('fuse-material').addEventListener('change', this.updateFusePreview.bind(this));

        // Filters
        document.getElementById('region-filter').addEventListener('change', this.filterShrines.bind(this));
        document.getElementById('completion-filter').addEventListener('change', this.filterShrines.bind(this));
        document.getElementById('category-filter').addEventListener('change', this.filterBuilds.bind(this));
        document.getElementById('popularity-filter').addEventListener('change', this.filterBuilds.bind(this));
        document.getElementById('effect-filter').addEventListener('change', this.filterRecipes.bind(this));
        document.getElementById('material-category').addEventListener('change', this.filterMaterials.bind(this));

        // Search
        document.getElementById('recipe-search').addEventListener('input', this.searchRecipes.bind(this));
        document.getElementById('materials-search').addEventListener('input', this.searchMaterials.bind(this));

        // Modal
        document.getElementById('build-submit-form').addEventListener('submit', this.submitBuild.bind(this));

        // Smooth scroll for hero buttons
        window.scrollToSection = this.scrollToSection.bind(this);
        window.showSubmitBuild = this.showSubmitBuild.bind(this);
        window.closeSubmitBuild = this.closeSubmitBuild.bind(this);
        window.calculateFuse = this.calculateFuse.bind(this);
    }

    loadData() {
        this.loadShrines();
        this.loadBuilds();
        this.loadRecipes();
        this.loadMaterials();
        this.loadFuseData();
    }

    loadShrines() {
        this.shrines = [
            {
                id: 1,
                name: "Lookout Landing Skyview Tower",
                region: "surface",
                location: "Central Hyrule",
                coordinates: { x: -0.25, y: 0.15 },
                completed: true,
                type: "skyview",
                reward: "Fast Travel"
            },
            {
                id: 2,
                name: "Ukouh Shrine",
                region: "sky",
                location: "Great Sky Island",
                coordinates: { x: -0.28, y: 0.46 },
                completed: true,
                type: "shrine",
                reward: "Light of Blessing"
            },
            {
                id: 3,
                name: "In-isa Shrine",
                region: "sky",
                location: "Great Sky Island",
                coordinates: { x: -0.28, y: 0.46 },
                completed: true,
                type: "shrine",
                reward: "Light of Blessing"
            },
            {
                id: 4,
                name: "Gutanbac Shrine",
                region: "sky",
                location: "Great Sky Island",
                coordinates: { x: -0.20, y: 0.47 },
                completed: false,
                type: "shrine",
                reward: "Light of Blessing"
            },
            {
                id: 5,
                name: "Nachoyah Shrine",
                region: "sky",
                location: "Great Sky Island",
                coordinates: { x: -0.32, y: 0.45 },
                completed: false,
                type: "shrine",
                reward: "Light of Blessing"
            },
            {
                id: 6,
                name: "Kyononis Shrine",
                region: "surface",
                location: "Lanayru",
                coordinates: { x: 0.23, y: 0.37 },
                completed: true,
                type: "shrine",
                reward: "Light of Blessing"
            }
        ];
    }

    loadBuilds() {
        this.builds = [
            {
                id: 1,
                name: "Sky Cruiser MK-III",
                category: "vehicles",
                author: "HyruleEngineer",
                rating: 4.8,
                likes: 234,
                description: "High-speed aerial vehicle perfect for exploring the Sky Islands. Features excellent stability and fuel efficiency.",
                materials: ["Wing x4", "Steering Stick x1", "Battery x2", "Rocket x2"],
                image: "🚁",
                tags: ["flying", "fast", "exploration"]
            },
            {
                id: 2,
                name: "Automated Korok Finder",
                category: "contraptions",
                author: "SeedHunter",
                rating: 4.9,
                likes: 187,
                description: "Mechanical contraption that helps detect nearby Korok hiding spots using sound sensors.",
                materials: ["Construct Head x1", "Speaker x2", "Wheel x4", "Battery x1"],
                image: "🤖",
                tags: ["automation", "korok", "helpful"]
            },
            {
                id: 3,
                name: "Elemental Spear Combo",
                category: "weapons",
                author: "WeaponMaster",
                rating: 4.7,
                likes: 156,
                description: "Devastating spear build that combines multiple elemental effects for maximum damage.",
                materials: ["Royal Halberd x1", "Like Like Stone x1", "Electric Keese Eyeball x1"],
                image: "⚡",
                tags: ["combat", "elemental", "spear"]
            },
            {
                id: 4,
                name: "Hyrule Castle Replica",
                category: "art",
                author: "ArchitectLink",
                rating: 5.0,
                likes: 445,
                description: "Detailed miniature replica of Hyrule Castle using various building materials.",
                materials: ["Stone Slab x50", "Wooden Plank x30", "Metal Plate x20"],
                image: "🏰",
                tags: ["architecture", "detailed", "castle"]
            },
            {
                id: 5,
                name: "Monster Truck Supreme",
                category: "vehicles",
                author: "GearHead",
                rating: 4.6,
                likes: 203,
                description: "All-terrain vehicle capable of climbing any surface and crushing obstacles.",
                materials: ["Large Wheel x4", "Steering Stick x1", "Rocket x4", "Spring x2"],
                image: "🚗",
                tags: ["ground", "powerful", "climbing"]
            },
            {
                id: 6,
                name: "Auto-Cook Station",
                category: "contraptions",
                author: "ChefLink",
                rating: 4.4,
                ls: 128,
                description: "Automated cooking station that prepares meals with perfect timing every time.",
                materials: ["Portable Pot x1", "Flame Emitter x2", "Switch x1", "Timer x1"],
                image: "🍳",
                tags: ["cooking", "automation", "convenience"]
            }
        ];
    }

    loadRecipes() {
        this.recipes = [
            {
                id: 1,
                name: "Hearty Radish Stew",
                ingredients: ["Hearty Radish x1", "Any vegetable x4"],
                effect: "Full Recovery + Extra Hearts",
                duration: "N/A",
                sellPrice: 70,
                type: "recovery",
                difficulty: "easy"
            },
            {
                id: 2,
                name: "Mighty Banana Split",
                ingredients: ["Mighty Banana x5"],
                effect: "Attack Up Lv3",
                duration: "4:10",
                sellPrice: 90,
                type: "attack",
                difficulty: "easy"
            },
            {
                id: 3,
                name: "Sneaky River Snail Stew",
                ingredients: ["Sneaky River Snail x3", "Hylian Rice x1", "Goat Butter x1"],
                effect: "Stealth Up Lv3",
                duration: "7:30",
                sellPrice: 85,
                type: "stealth",
                difficulty: "medium"
            },
            {
                id: 4,
                name: "Spicy Elixir",
                ingredients: ["Warm Darner x1", "Monster Part x1-4"],
                effect: "Cold Resistance Lv1-3",
                duration: "2:30-12:30",
                sellPrice: 25,
                type: "cold",
                difficulty: "easy"
            },
            {
                id: 5,
                name: "Energizing Honeyed Fish",
                ingredients: ["Courser Bee Honey x1", "Hyrule Bass x1", "Staminoka Bass x1"],
                effect: "Stamina Recovery + Extra Wheel",
                duration: "N/A",
                sellPrice: 110,
                type: "stamina",
                difficulty: "medium"
            },
            {
                id: 6,
                name: "Tough Prime Meat Stew",
                ingredients: ["Raw Prime Meat x1", "Armored Carp x1", "Fortified Pumpkin x1"],
                effect: "Defense Up Lv2",
                duration: "5:40",
                sellPrice: 95,
                type: "defense",
                difficulty: "medium"
            }
        ];
    }

    loadMaterials() {
        this.materials = [
            { id: 1, name: "Bomb Flower", category: "plants", location: "Sky Islands, Caves", rarity: "common", fuseAttack: 40 },
            { id: 2, name: "Muddle Bud", category: "plants", location: "Underground", rarity: "uncommon", fuseAttack: 0 },
            { id: 3, name: "Silver Lynel Horn", category: "monsters", location: "Silver Lynel", rarity: "legendary", fuseAttack: 55 },
            { id: 4, name: "Keese Eyeball", category: "monsters", location: "Keese", rarity: "common", fuseAttack: 10 },
            { id: 5, name: "Chu Chu Jelly", category: "monsters", location: "Chu Chu", rarity: "common", fuseAttack: 5 },
            { id: 6, name: "Diamond", category: "ores", location: "Ore deposits", rarity: "rare", fuseAttack: 25 },
            { id: 7, name: "Zonaite", category: "ores", location: "Sky Islands, Depths", rarity: "uncommon", fuseAttack: 10 },
            { id: 8, name: "Captain Construct Horn", category: "monsters", location: "Captain Construct", rarity: "uncommon", fuseAttack: 15 }
        ];
    }

    loadFuseData() {
        this.fuseData = {
            weapons: {
                "master-sword": { name: "Master Sword", baseAttack: 30, durability: "high" },
                "royal-broadsword": { name: "Royal Broadsword", baseAttack: 24, durability: "medium" },
                "traveler-sword": { name: "Traveler's Sword", baseAttack: 5, durability: "low" },
                "knight-sword": { name: "Knight's Sword", baseAttack: 12, durability: "medium" }
            },
            shields: {
                "hylian-shield": { name: "Hylian Shield", baseDefense: 90, durability: "legendary" },
                "pot-lid": { name: "Pot Lid", baseDefense: 1, durability: "very-low" }
            },
            materials: {
                "silver-lynel-horn": { name: "Silver Lynel Horn", fuseValue: 55, effect: "Massive damage increase" },
                "bomb-flower": { name: "Bomb Flower", fuseValue: 40, effect: "Explosive damage" },
                "muddle-bud": { name: "Muddle Bud", fuseValue: 0, effect: "Confuses enemies on hit" },
                "keese-eyeball": { name: "Keese Eyeball", fuseValue: 10, effect: "Homes in on enemies" },
                "chu-chu-jelly": { name: "Chu Chu Jelly", fuseValue: 5, effect: "Slight attack boost" },
                "spiky-shield": { name: "Spiky Shield", fuseValue: 8, effect: "Damages attackers" }
            }
        };
    }

    toggleMobileMenu() {
        const menu = document.querySelector('.nav-menu');
        const hamburger = document.querySelector('.hamburger');
        
        menu.classList.toggle('active');
        hamburger.classList.toggle('active');
    }

    handleNavigation(e) {
        e.preventDefault();
        
        // Update active nav link
        document.querySelectorAll('.nav-link').forEach(link => {
            link.classList.remove('active');
        });
        e.target.classList.add('active');
        
        // Smooth scroll to section
        const targetId = e.target.getAttribute('href');
        this.scrollToSection(targetId.substring(1));
        
        // Close mobile menu if open
        document.querySelector('.nav-menu').classList.remove('active');
    }

    scrollToSection(sectionId) {
        const element = document.getElementById(sectionId);
        if (element) {
            const offset = 80; // Account for fixed navbar
            const elementPosition = element.offsetTop - offset;
            
            window.scrollTo({
                top: elementPosition,
                behavior: 'smooth'
            });
        }
    }

    calculateFuse() {
        const baseItem = document.getElementById('base-item').value;
        const fuseMaterial = document.getElementById('fuse-material').value;
        const resultDiv = document.getElementById('fuse-result');
        
        if (!baseItem || !fuseMaterial) {
            resultDiv.style.display = 'none';
            return;
        }
        
        const base = this.fuseData.weapons[baseItem] || this.fuseData.shields[baseItem];
        const material = this.fuseData.materials[fuseMaterial];
        
        if (base && material) {
            const totalAttack = (base.baseAttack || base.baseDefense) + material.fuseValue;
            
            document.getElementById('attack-power').textContent = totalAttack;
            document.getElementById('special-effect').textContent = material.effect;
            document.getElementById('result-description').textContent = 
                `This ${base.name} fused with ${material.name} creates a powerful combination perfect for combat situations. ${material.effect}`;
                
            resultDiv.style.display = 'block';
            resultDiv.classList.add('fade-in');
        }
    }

    updateFusePreview() {
        const baseItem = document.getElementById('base-item').value;
        const fuseMaterial = document.getElementById('fuse-material').value;
        
        if (baseItem && fuseMaterial) {
            // Auto-calculate when both items are selected
            setTimeout(() => this.calculateFuse(), 300);
        }
    }

    renderShrines() {
        const grid = document.getElementById('shrine-grid');
        const completedCount = this.shrines.filter(shrine => shrine.completed).length;
        
        // Update progress bar
        const progressBar = document.getElementById('shrine-progress');
        const progressText = document.querySelector('.progress-text');
        const progressPercent = (completedCount / this.shrines.length) * 100;
        
        progressBar.style.width = `${progressPercent}%`;
        progressText.textContent = `${completedCount}/${this.shrines.length} Complete`;
        
        // Render shrine cards
        grid.innerHTML = '';
        this.shrines.forEach(shrine => {
            const shrineCard = this.createShrineCard(shrine);
            grid.appendChild(shrineCard);
        });
    }

    createShrineCard(shrine) {
        const card = document.createElement('div');
        card.className = `card shrine-card ${shrine.completed ? 'completed' : ''}`;
        card.style.borderLeft = `4px solid ${shrine.completed ? 'var(--success-green)' : 'var(--shrine-gold)'}`;
        
        card.innerHTML = `
            <div style="display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 1rem;">
                <h3 style="font-family: var(--font-title); color: var(--text-dark);">${shrine.name}</h3>
                <span style="font-size: 1.5rem; opacity: 0.7;">${shrine.completed ? '✅' : '⭐'}</span>
            </div>
            <div style="margin-bottom: 0.5rem;">
                <strong>Region:</strong> ${shrine.location}
            </div>
            <div style="margin-bottom: 0.5rem;">
                <strong>Type:</strong> ${shrine.region === 'sky' ? '🌤️ Sky' : shrine.region === 'depths' ? '🕳️ Depths' : '🌍 Surface'}
            </div>
            <div style="margin-bottom: 1rem;">
                <strong>Reward:</strong> ${shrine.reward}
            </div>
            <button onclick="toggleShrineCompletion(${shrine.id})" class="btn ${shrine.completed ? 'btn-secondary' : 'btn-primary'}" style="width: 100%;">
                ${shrine.completed ? 'Mark Incomplete' : 'Mark Complete'}
            </button>
        `;
        
        return card;
    }

    renderBuilds() {
        const grid = document.getElementById('builds-grid');
        grid.innerHTML = '';
        
        this.builds.forEach(build => {
            const buildCard = this.createBuildCard(build);
            grid.appendChild(buildCard);
        });
    }

    createBuildCard(build) {
        const card = document.createElement('div');
        card.className = 'card build-card fade-in';
        
        const stars = '⭐'.repeat(Math.floor(build.rating));
        const categoryIcon = {
            'vehicles': '🚗',
            'weapons': '⚔️',
            'contraptions': '⚙️',
            'art': '🎨'
        }[build.category] || '📦';
        
        card.innerHTML = `
            <div style="display: flex; align-items: center; gap: 1rem; margin-bottom: 1rem;">
                <div style="font-size: 3rem;">${build.image}</div>
                <div>
                    <h3 style="font-family: var(--font-title); color: var(--text-dark); margin-bottom: 0.25rem;">${build.name}</h3>
                    <div style="color: #64748b; font-size: 0.9rem;">by ${build.author}</div>
                </div>
            </div>
            <div style="margin-bottom: 1rem;">
                <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 0.5rem;">
                    <span style="background: var(--shrine-gold); color: white; padding: 0.25rem 0.5rem; border-radius: 12px; font-size: 0.8rem;">
                        ${categoryIcon} ${build.category.charAt(0).toUpperCase() + build.category.slice(1)}
                    </span>
                    <div style="display: flex; align-items: center; gap: 0.5rem;">
                        <span>${stars} ${build.rating}</span>
                        <span style="color: #64748b;">❤️ ${build.likes}</span>
                    </div>
                </div>
                <p style="color: #64748b; line-height: 1.5; margin-bottom: 1rem;">${build.description}</p>
                <details>
                    <summary style="cursor: pointer; font-weight: 600; margin-bottom: 0.5rem;">Required Materials</summary>
                    <ul style="margin-left: 1rem; color: #64748b;">
                        ${build.materials.map(material => `<li>${material}</li>`).join('')}
                    </ul>
                </details>
            </div>
            <div style="display: flex; gap: 0.5rem;">
                <button class="btn btn-primary" style="flex: 1;">View Build</button>
                <button class="btn btn-secondary" onclick="likeBuild(${build.id})">❤️</button>
            </div>
        `;
        
        return card;
    }

    renderRecipes() {
        const grid = document.getElementById('recipes-grid');
        grid.innerHTML = '';
        
        this.recipes.forEach(recipe => {
            const recipeCard = this.createRecipeCard(recipe);
            grid.appendChild(recipeCard);
        });
    }

    createRecipeCard(recipe) {
        const card = document.createElement('div');
        card.className = 'card recipe-card fade-in';
        
        const typeIcons = {
            'recovery': '❤️',
            'attack': '⚔️',
            'defense': '🛡️',
            'stealth': '👤',
            'speed': '💨',
            'cold': '❄️',
            'heat': '🔥',
            'stamina': '🔋'
        };
        
        const difficultyColors = {
            'easy': 'var(--success-green)',
            'medium': 'var(--shrine-gold)',
            'hard': 'var(--danger-red)'
        };
        
        card.innerHTML = `
            <div style="display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 1rem;">
                <h3 style="font-family: var(--font-title); color: var(--text-dark);">${recipe.name}</h3>
                <span style="font-size: 1.5rem;">${typeIcons[recipe.type] || '🍳'}</span>
            </div>
            <div style="margin-bottom: 1rem;">
                <div style="margin-bottom: 0.5rem;">
                    <strong>Ingredients:</strong>
                    <ul style="margin: 0.25rem 0 0 1rem; color: #64748b;">
                        ${recipe.ingredients.map(ingredient => `<li>${ingredient}</li>`).join('')}
                    </ul>
                </div>
                <div style="margin-bottom: 0.5rem;">
                    <strong>Effect:</strong> <span style="color: var(--shrine-gold);">${recipe.effect}</span>
                </div>
                ${recipe.duration !== 'N/A' ? `
                    <div style="margin-bottom: 0.5rem;">
                        <strong>Duration:</strong> ${recipe.duration}
                    </div>
                ` : ''}
                <div style="display: flex; justify-content: space-between; align-items: center;">
                    <span><strong>Sell Price:</strong> ${recipe.sellPrice} rupees</span>
                    <span style="background: ${difficultyColors[recipe.difficulty]}; color: white; padding: 0.25rem 0.5rem; border-radius: 12px; font-size: 0.8rem;">
                        ${recipe.difficulty.charAt(0).toUpperCase() + recipe.difficulty.slice(1)}
                    </span>
                </div>
            </div>
            <button class="btn btn-primary" style="width: 100%;">Add to Cookbook</button>
        `;
        
        return card;
    }

    renderMaterials() {
        const grid = document.getElementById('materials-grid');
        grid.innerHTML = '';
        
        this.materials.forEach(material => {
            const materialCard = this.createMaterialCard(material);
            grid.appendChild(materialCard);
        });
    }

    createMaterialCard(material) {
        const card = document.createElement('div');
        card.className = 'card material-card fade-in';
        
        const rarityColors = {
            'common': 'var(--success-green)',
            'uncommon': 'var(--shrine-gold)',
            'rare': 'var(--accent-blue)',
            'legendary': 'var(--danger-red)'
        };
        
        const categoryIcons = {
            'plants': '🌱',
            'monsters': '👹',
            'ores': '💎',
            'creatures': '🦋',
            'equipment': '⚙️'
        };
        
        card.innerHTML = `
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 0.5rem;">
                <h4 style="font-weight: 600; color: var(--text-dark);">${material.name}</h4>
                <span style="font-size: 1.2rem;">${categoryIcons[material.category] || '📦'}</span>
            </div>
            <div style="margin-bottom: 0.5rem; font-size: 0.9rem; color: #64748b;">
                <strong>Found:</strong> ${material.location}
            </div>
            <div style="display: flex; justify-content: space-between; align-items: center;">
                <span style="background: ${rarityColors[material.rarity]}; color: white; padding: 0.2rem 0.5rem; border-radius: 8px; font-size: 0.8rem;">
                    ${material.rarity.charAt(0).toUpperCase() + material.rarity.slice(1)}
                </span>
                <span style="font-weight: 600; color: var(--shrine-gold);">+${material.fuseAttack} ATK</span>
            </div>
        `;
        
        return card;
    }

    filterShrines() {
        const regionFilter = document.getElementById('region-filter').value;
        const completionFilter = document.getElementById('completion-filter').value;
        
        // Filter logic would go here
        console.log('Filtering shrines:', { regionFilter, completionFilter });
    }

    filterBuilds() {
        const categoryFilter = document.getElementById('category-filter').value;
        const popularityFilter = document.getElementById('popularity-filter').value;
        
        let filteredBuilds = [...this.builds];
        
        if (categoryFilter !== 'all') {
            filteredBuilds = filteredBuilds.filter(build => build.category === categoryFilter);
        }
        
        if (popularityFilter === 'popular') {
            filteredBuilds.sort((a, b) => b.likes - a.likes);
        } else if (popularityFilter === 'recent') {
            filteredBuilds.sort((a, b) => b.id - a.id);
        } else if (popularityFilter === 'rated') {
            filteredBuilds.sort((a, b) => b.rating - a.rating);
        }
        
        this.builds = filteredBuilds;
        this.renderBuilds();
    }

    filterRecipes() {
        const effectFilter = document.getElementById('effect-filter').value;
        
        // Filter logic would go here
        console.log('Filtering recipes by effect:', effectFilter);
    }

    filterMaterials() {
        const categoryFilter = document.getElementById('material-category').value;
        
        // Filter logic would go here
        console.log('Filtering materials by category:', categoryFilter);
    }

    searchRecipes() {
        const query = document.getElementById('recipe-search').value.toLowerCase();
        
        // Search logic would go here
        console.log('Searching recipes:', query);
    }

    searchMaterials() {
        const query = document.getElementById('materials-search').value.toLowerCase();
        
        // Search logic would go here
        console.log('Searching materials:', query);
    }

    showSubmitBuild() {
        document.getElementById('submit-build-modal').style.display = 'block';
    }

    closeSubmitBuild() {
        document.getElementById('submit-build-modal').style.display = 'none';
    }

    submitBuild(e) {
        e.preventDefault();
        
        const formData = new FormData(e.target);
        const newBuild = {
            id: this.builds.length + 1,
            name: formData.get('build-name'),
            category: formData.get('build-category'),
            author: 'You',
            rating: 0,
            likes: 0,
            description: formData.get('build-description'),
            materials: formData.get('build-materials').split('\n').filter(m => m.trim()),
            image: '🆕',
            tags: []
        };
        
        this.builds.unshift(newBuild);
        this.renderBuilds();
        this.closeSubmitBuild();
        
        // Show success message
        this.showNotification('✅ Build submitted successfully!', 'success');
        
        e.target.reset();
    }

    updateStats() {
        const completedShrines = this.shrines.filter(s => s.completed).length;
        
        // Animate number counting
        this.animateCounter('shrine-count', completedShrines);
        this.animateCounter('fuse-combinations', 1247);
        this.animateCounter('community-builds', this.builds.length);
        this.animateCounter('recipe-count', this.recipes.length);
    }

    animateCounter(elementId, targetValue) {
        const element = document.getElementById(elementId);
        const startValue = 0;
        const duration = 2000;
        const startTime = performance.now();
        
        const animate = (currentTime) => {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const currentValue = Math.floor(startValue + (targetValue - startValue) * progress);
            
            element.textContent = currentValue;
            
            if (progress < 1) {
                requestAnimationFrame(animate);
            }
        };
        
        requestAnimationFrame(animate);
    }

    showNotification(message, type = 'info') {
        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.style.cssText = `
            position: fixed;
            top: 100px;
            right: 20px;
            background: ${type === 'success' ? 'var(--success-green)' : 'var(--accent-blue)'};
            color: white;
            padding: 1rem 1.5rem;
            border-radius: 12px;
            box-shadow: var(--shadow-lg);
            z-index: 2000;
            animation: slideIn 0.3s ease;
            max-width: 300px;
        `;
        notification.textContent = message;
        
        document.body.appendChild(notification);
        
        setTimeout(() => {
            notification.style.animation = 'slideOut 0.3s ease';
            setTimeout(() => {
                if (document.body.contains(notification)) {
                    document.body.removeChild(notification);
                }
            }, 300);
        }, 3000);
    }

    loadProgress() {
        return JSON.parse(localStorage.getItem('hyrule-companion-progress') || '{}');
    }

    saveProgress() {
        localStorage.setItem('hyrule-companion-progress', JSON.stringify(this.userProgress));
    }
}

// Global functions for onclick handlers
window.toggleShrineCompletion = function(shrineId) {
    const app = window.hyruleApp;
    const shrine = app.shrines.find(s => s.id === shrineId);
    if (shrine) {
        shrine.completed = !shrine.completed;
        app.renderShrines();
        app.updateStats();
        app.saveProgress();
    }
};

window.likeBuild = function(buildId) {
    const app = window.hyruleApp;
    const build = app.builds.find(b => b.id === buildId);
    if (build) {
        build.likes += 1;
        app.renderBuilds();
        app.showNotification('❤️ Build liked!', 'success');
    }
};

// Initialize app when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.hyruleApp = new HyruleCompanion();
    
    // Smooth scrolling for all internal links
    document.addEventListener('click', (e) => {
        if (e.target.matches('a[href^="#"]')) {
            e.preventDefault();
            const target = document.querySelector(e.target.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        }
    });
    
    // Close modal when clicking outside
    window.addEventListener('click', (e) => {
        const modal = document.getElementById('submit-build-modal');
        if (e.target === modal) {
            modal.style.display = 'none';
        }
    });
});

// Add notification animations to CSS dynamically
const notificationStyles = document.createElement('style');
notificationStyles.textContent = `
    @keyframes slideIn {
        from { transform: translateX(100%); opacity: 0; }
        to { transform: translateX(0); opacity: 1; }
    }
    
    @keyframes slideOut {
        from { transform: translateX(0); opacity: 1; }
        to { transform: translateX(100%); opacity: 0; }
    }
`;
document.head.appendChild(notificationStyles);