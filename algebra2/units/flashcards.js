// Algebra 2 Flashcards - Systems of Equations
// Uses the same flashcard interaction pattern as the Calculus section

(function() {
    const deck = {
        deckId: 'alg1_key_definitions_systems',
        title: 'Key Definitions + Choosing a Method (Systems of Equations)',
        gradeLevel: 'Algebra 1',
        cards: [
            {
                id: 'variable',
                term: 'Variable',
                definition: 'A letter that represents a number (x or y).',
                front: 'Variable',
                back: 'A letter that represents a number (x or y).\n\nQuick check: What can change in an equation? → the variable.',
                examples: ['In 3x + 2 = 11, x is the variable.', 'In y = 2x - 5, x and y are variables.'],
                commonMistakes: ['Treating a variable as a label instead of a number.', 'Forgetting a variable can represent many values until solved.']
            },
            {
                id: 'coefficient',
                term: 'Coefficient',
                definition: 'The number in front of a variable.',
                front: 'Coefficient',
                back: 'The number in front of a variable.\n\nExample: In 3x, the coefficient is 3.\nIf no number is shown (x), the coefficient is 1.',
                examples: ['-7y has coefficient -7.', 'x has coefficient 1.'],
                commonMistakes: ['Missing the negative sign (thinking -4x has coefficient 4).', 'Forgetting x = 1x.']
            },
            {
                id: 'constant',
                term: 'Constant',
                definition: 'A number without a variable.',
                front: 'Constant',
                back: 'A number without a variable.\n\nQuick check: If there’s no letter, it’s a constant.',
                examples: ['In 5x + 9, the constant is 9.', 'In y = 2x - 5, the constant is -5.'],
                commonMistakes: ['Calling a coefficient a constant.', 'Ignoring negative constants (e.g., -5).']
            },
            {
                id: 'term',
                term: 'Term',
                definition: 'A single part of an expression separated by + or −.',
                front: 'Term',
                back: 'A single part of an expression separated by + or −.\n\nExample: In 4x − 7 + y, the terms are 4x, −7, and y.',
                examples: ['In 2x + 3y - 8, the terms are 2x, 3y, -8.'],
                commonMistakes: ['Dropping the negative sign from a term (treating -7 as 7).', 'Thinking 4x is two terms (it is one term).']
            },
            {
                id: 'combining_like_terms',
                term: 'Combining Like Terms',
                definition: 'Adding or subtracting terms with the same variable.',
                front: 'Combining Like Terms',
                back: 'Adding or subtracting terms with the same variable.\n\nRule: You can only combine terms with matching variables and exponents.\nExample: 3x + 5x = 8x.',
                examples: ['2y - 7y = -5y', '4x + 3 - x + 9 = 3x + 12'],
                commonMistakes: ['Combining unlike terms (x + y ≠ 2xy, and x + 3 ≠ 3x).', 'Combining different powers (x + x^2 cannot combine).']
            },
            {
                id: 'isolating_the_variable',
                term: 'Isolating the Variable',
                definition: 'Getting one variable alone on one side of the equation.',
                front: 'Isolating the Variable',
                back: 'Getting one variable alone on one side of the equation.\n\nRule: Whatever you do to one side, you must do to the other.',
                examples: ['x + 5 = 12 → x = 7', '2y = 10 → y = 5'],
                commonMistakes: ['Doing an operation on only one side.', 'Not undoing operations in the correct order.']
            },
            {
                id: 'ordered_pair',
                term: 'Ordered Pair',
                definition: '(x, y) — the solution to the system.',
                front: 'Ordered Pair',
                back: '(x, y) — the solution to the system.\n\nRule: Always written in the order (x, y).',
                examples: ['(2, -1) means x = 2 and y = -1.'],
                commonMistakes: ['Swapping the order (writing (y, x)).', 'Forgetting the ordered pair must satisfy BOTH equations.']
            },
            {
                id: 'substitution',
                term: 'Substitution',
                definition: 'Replacing a variable with its value.',
                front: 'Substitution',
                back: 'Replacing a variable with its value.\n\nSystem-solving idea: Plug one equation into the other.',
                examples: ['If y = 3x + 2, substitute (3x + 2) everywhere you see y.'],
                commonMistakes: ['Substituting into only part of an equation.', 'Forgetting parentheses when substituting an expression (e.g., y = 3x + 2).']
            },
            {
                id: 'elimination',
                term: 'Elimination',
                definition: 'Adding or subtracting equations to cancel a variable.',
                front: 'Elimination',
                back: 'Adding or subtracting equations to cancel a variable.\n\nProcess: Line them up → add/subtract → one variable disappears.',
                examples: ['2x + y = 7 and -2x + y = 1 → add to eliminate x.'],
                commonMistakes: ['Adding when you should subtract (or vice versa).', 'Multiplying one equation but forgetting to multiply every term.']
            },
            {
                id: 'choose_method',
                term: 'Which method should I choose?',
                definition: 'Choose the method that makes the first step easiest.',
                front: 'Which method should I choose?',
                back: 'Choose the method that makes the first step easiest.\n\nDecision shortcut:\n1) Is a variable already isolated? → Substitution\n2) Can I cancel a variable easily? → Elimination\n3) Do I want a visual answer? → Graphing',
                examples: ['y = 3x + 2 → Substitution is usually fastest.', '2x + y = 7 and -2x + y = 1 → Elimination is fast.'],
                commonMistakes: ['Picking a method that creates messy fractions early.', 'Graphing when exact values are needed.']
            },
            {
                id: 'when_to_use_substitution',
                term: 'When should I use substitution?',
                definition: 'Use substitution when one equation is solved (or nearly solved) for a variable.',
                front: 'When should I use substitution?',
                back: 'Use substitution when:\n• One equation is already solved for a variable\n• OR a variable has coefficient 1 or -1\n\nTrigger example: y = 3x + 2\n\nRule: If a variable is already alone, substitute it.',
                examples: ['y = 2x - 5 with x + y = 9 → substitute 2x - 5 for y.'],
                commonMistakes: ['Not using parentheses when substituting.', 'Choosing substitution when it immediately creates fractions.']
            },
            {
                id: 'when_to_use_elimination',
                term: 'When should I use elimination?',
                definition: 'Use elimination when coefficients line up or can be made to line up quickly.',
                front: 'When should I use elimination?',
                back: 'Use elimination when:\n• Variables line up easily\n• Coefficients match or can match quickly\n\nTrigger example:\n2x + y = 7\n-2x + y = 1\n\nRule: If adding or subtracting cancels a variable, eliminate.',
                examples: ['x + 2y = 10 and -x + 5y = 1 → add to eliminate x.'],
                commonMistakes: ['Multiplying one equation but not every term.', 'Sign errors when adding/subtracting equations.']
            },
            {
                id: 'when_to_use_graphing',
                term: 'When should I use graphing?',
                definition: 'Use graphing when equations are easy to graph and an approximate solution is acceptable.',
                front: 'When should I use graphing?',
                back: 'Use graphing when:\n• Equations are in slope-intercept form (y = mx + b)\n• OR lines are easy to sketch\n• Approximate answer is OK\n\nRule: The solution is where the lines intersect.',
                examples: ['y = 2x + 1 and y = -x + 4 → intersection is the solution.'],
                commonMistakes: ['Reading an intersection inaccurately.', 'Graphing when the solution is not near a grid point and exactness matters.']
            },
            {
                id: 'avoid_substitution',
                term: 'When should I avoid substitution?',
                definition: 'Avoid substitution when it causes messy algebra early.',
                front: 'When should I avoid substitution?',
                back: 'Avoid substitution when:\n• Both equations are messy\n• Substitution creates fractions early\n\nBetter choice in that case: elimination (if possible).',
                examples: ['(3/5)x + y = 2 and (7/9)x - 2y = 1 → elimination may be cleaner.'],
                commonMistakes: ['Forcing substitution even when it makes the work much longer.']
            },
            {
                id: 'avoid_elimination',
                term: 'When should I avoid elimination?',
                definition: 'Avoid elimination when it requires large multipliers to match coefficients.',
                front: 'When should I avoid elimination?',
                back: 'Avoid elimination when:\n• Coefficients don’t match and require large multipliers\n\nBetter choice: substitution (if you can isolate a variable easily).',
                examples: ['7x + 9y = 1 and 11x - 5y = 3 might lead to big numbers if you eliminate x.'],
                commonMistakes: ['Creating huge coefficients unnecessarily, then making arithmetic errors.']
            },
            {
                id: 'avoid_graphing',
                term: 'When should I avoid graphing?',
                definition: 'Avoid graphing when accuracy matters or the solution is not an integer.',
                front: 'When should I avoid graphing?',
                back: 'Avoid graphing when:\n• Solutions are not integers\n• Precision matters\n\nUse substitution or elimination for exact answers.',
                examples: ['Lines that intersect at (1.7, -2.3) are hard to read exactly from a graph.'],
                commonMistakes: ['Reporting an approximate point as an exact answer.']
            },
            {
                id: 'final_check',
                term: 'Final Check',
                definition: 'Verify the ordered pair in BOTH equations.',
                front: 'Final check: how do I verify my solution?',
                back: 'Plug your ordered pair into BOTH original equations.\nIf it works in both, it’s correct.\nIf it fails in one, something went wrong.',
                examples: ['If solution is (2, -1), check x=2 and y=-1 in both equations.'],
                commonMistakes: ['Checking only one equation.', 'Plugging in values but making arithmetic mistakes.']
            }
        ]
    };

    const Algebra2Flashcards = {
        deck,
        flashcards: deck.cards,
        cardOrder: [],
        currentCardIndex: 0,
        reviewedCards: new Set(),
        isFlipped: false,
        eventsBound: false,

        init() {
            this.flashcards = this.deck.cards;
            this.cardOrder = [...Array(this.flashcards.length).keys()];
            this.currentCardIndex = 0;
            this.reviewedCards = new Set();
            this.isFlipped = false;

            this.bindEvents();
            this.applyParams();
            this.updateCardDisplay();
            this.updateProgress();
            this.updateNavigationButtons();
        },

        bindEvents() {
            if (this.eventsBound) return;

            const prevBtn = document.getElementById('prevFlashcard');
            const nextBtn = document.getElementById('nextFlashcard');
            const shuffleBtn = document.getElementById('shuffleFlashcards');
            const resetBtn = document.getElementById('resetFlashcards');
            const viewAllBtn = document.getElementById('viewAllFlashcards');
            const copyBtn = document.getElementById('copyPermalink');
            const flashcard = document.getElementById('flashcard');

            prevBtn?.addEventListener('click', () => this.previousCard());
            nextBtn?.addEventListener('click', () => this.nextCard());
            shuffleBtn?.addEventListener('click', () => this.shuffleCards());
            resetBtn?.addEventListener('click', () => this.resetProgress());
            viewAllBtn?.addEventListener('click', () => this.showAllCards());
            copyBtn?.addEventListener('click', () => this.copyPermalink());
            flashcard?.addEventListener('click', () => this.flipCard());

            this.eventsBound = true;
        },

        applyParams() {
            const params = new URLSearchParams(window.location.search);
            const deckParam = params.get('deck');
            const cardParam = params.get('card');

            if (deckParam === this.deck.deckId && cardParam) {
                const targetIndex = this.flashcards.findIndex(card => card.id === cardParam);
                if (targetIndex >= 0) {
                    this.currentCardIndex = this.cardOrder.indexOf(targetIndex);
                    if (this.currentCardIndex === -1) {
                        this.currentCardIndex = 0;
                    }
                }
            }
        },

        getCurrentCard() {
            return this.flashcards[this.cardOrder[this.currentCardIndex]];
        },

        updateCardDisplay() {
            const card = this.getCurrentCard();
            const frontText = document.getElementById('frontText');
            const backText = document.getElementById('backText');
            const cardCounter = document.getElementById('flashcardCounter');
            const flashcard = document.getElementById('flashcard');

            if (frontText) frontText.textContent = card.front || card.term;
            if (backText) backText.textContent = card.back || card.definition;
            if (cardCounter) cardCounter.textContent = `${this.currentCardIndex + 1} / ${this.flashcards.length}`;

            this.renderExtras(card);
            this.updatePermalink();

            if (flashcard) {
                flashcard.classList.remove('flipped');
                this.isFlipped = false;
            }
        },

        renderExtras(card) {
            const examplesSection = document.getElementById('examplesSection');
            const mistakesSection = document.getElementById('mistakesSection');

            if (examplesSection) {
                if (card.examples && card.examples.length) {
                    examplesSection.style.display = 'block';
                    examplesSection.innerHTML = `<h4>Examples</h4><ul>${card.examples.map(example => `<li>${example}</li>`).join('')}</ul>`;
                } else {
                    examplesSection.style.display = 'none';
                    examplesSection.innerHTML = '';
                }
            }

            if (mistakesSection) {
                if (card.commonMistakes && card.commonMistakes.length) {
                    mistakesSection.style.display = 'block';
                    mistakesSection.innerHTML = `<h4>Common Mistakes</h4><ul>${card.commonMistakes.map(mistake => `<li>${mistake}</li>`).join('')}</ul>`;
                } else {
                    mistakesSection.style.display = 'none';
                    mistakesSection.innerHTML = '';
                }
            }
        },

        updateProgress() {
            const progressFill = document.getElementById('flashcardProgressFill');
            const progressText = document.getElementById('flashcardProgressText');
            const percentage = (this.reviewedCards.size / this.flashcards.length) * 100;

            if (progressFill) progressFill.style.width = `${percentage}%`;
            if (progressText) progressText.textContent = `${this.reviewedCards.size} / ${this.flashcards.length} cards reviewed`;
        },

        updateNavigationButtons() {
            const prevBtn = document.getElementById('prevFlashcard');
            const nextBtn = document.getElementById('nextFlashcard');

            if (prevBtn) prevBtn.disabled = this.currentCardIndex === 0;
            if (nextBtn) nextBtn.disabled = this.currentCardIndex === this.flashcards.length - 1;
        },

        previousCard() {
            if (this.currentCardIndex > 0) {
                this.currentCardIndex--;
                this.updateCardDisplay();
                this.updateNavigationButtons();
            }
        },

        nextCard() {
            if (this.currentCardIndex < this.flashcards.length - 1) {
                this.currentCardIndex++;
                this.updateCardDisplay();
                this.updateNavigationButtons();
            }
        },

        flipCard() {
            const flashcard = document.getElementById('flashcard');
            if (flashcard) {
                flashcard.classList.toggle('flipped');
                this.isFlipped = !this.isFlipped;

                if (this.isFlipped) {
                    this.reviewedCards.add(this.cardOrder[this.currentCardIndex]);
                    this.updateProgress();
                }
            }
        },

        shuffleCards() {
            for (let i = this.cardOrder.length - 1; i > 0; i--) {
                const j = Math.floor(Math.random() * (i + 1));
                [this.cardOrder[i], this.cardOrder[j]] = [this.cardOrder[j], this.cardOrder[i]];
            }

            this.currentCardIndex = 0;
            this.updateCardDisplay();
            this.updateNavigationButtons();
        },

        resetProgress() {
            this.reviewedCards.clear();
            this.currentCardIndex = 0;
            this.cardOrder = [...Array(this.flashcards.length).keys()];
            this.updateCardDisplay();
            this.updateProgress();
            this.updateNavigationButtons();
        },

        showAllCards() {
            const allCardsView = document.getElementById('allFlashcardsView');
            const grid = document.getElementById('flashcardsGrid');

            if (allCardsView && grid) {
                const isVisible = allCardsView.style.display !== 'none';

                if (isVisible) {
                    allCardsView.style.display = 'none';
                    return;
                }

                grid.innerHTML = this.flashcards.map(card => `
                    <div class="mini-card">
                        <div class="mini-card-function">${card.front || card.term}</div>
                        <div style="text-align: center; margin: 8px 0; font-weight: bold; color: #666;">↓</div>
                        <div class="mini-card-derivative">${card.back || card.definition}</div>
                    </div>
                `).join('');

                allCardsView.style.display = 'block';
            }
        },

        updatePermalink() {
            const card = this.getCurrentCard();
            const url = new URL(window.location.href);
            url.searchParams.set('deck', this.deck.deckId);
            url.searchParams.set('card', card.id);

            history.replaceState(null, '', url.toString());

            const input = document.getElementById('flashcardPermalink');
            if (input) {
                input.value = url.toString();
            }
        },

        copyPermalink() {
            const input = document.getElementById('flashcardPermalink');
            if (!input) return;

            input.select();
            input.setSelectionRange(0, input.value.length);

            if (navigator.clipboard && navigator.clipboard.writeText) {
                navigator.clipboard.writeText(input.value);
            } else {
                document.execCommand('copy');
            }
        }
    };

    window.Algebra2Flashcards = Algebra2Flashcards;

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => Algebra2Flashcards.init());
    } else {
        Algebra2Flashcards.init();
    }
})();
