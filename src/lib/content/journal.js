/**
 * @typedef {
 *   | { type: 'p', text: import('$lib/schemas/product.js').LocalizedText }
 *   | { type: 'h2', text: import('$lib/schemas/product.js').LocalizedText }
 *   | {
 *       type: 'img',
 *       src: string | import('$lib/schemas/product.js').LocalizedText,
 *       width: number,
 *       height: number,
 *       alt: import('$lib/schemas/product.js').LocalizedText,
 *       caption?: import('$lib/schemas/product.js').LocalizedText,
 *       linkPath?: string
 *     }
 *   | { type: 'link', path: string, text: import('$lib/schemas/product.js').LocalizedText }
 * } JournalBlock
 *
 * @typedef {object} JournalPost
 * @property {string} slug
 * @property {string} tagKey - key of the m.* message function used as the tag chip label (journal_tag*)
 * @property {import('$lib/schemas/product.js').LocalizedText} title
 * @property {import('$lib/schemas/product.js').LocalizedText} excerpt
 * @property {string} date - ISO date (YYYY-MM-DD), formatted per-locale at render time
 * @property {number} readMinutes
 * @property {boolean} [featured] - shown as the lead banner; excluded from the grid below it
 * @property {JournalBlock[]} [body] - full article content; when present the card links to /journal/[slug]/
 */

/**
 * Launch content for the Journal - written in the same voice as the rest of
 * the site's copy. Replace with the owner's own posts over time; the page
 * works the same either way.
 * @type {JournalPost[]}
 */
export const journalPosts = [
	{
		slug: 'crochet-gauge-and-tension',
		featured: true,
		tagKey: 'journal_tagWorkshop',
		date: '2026-12-01',
		readMinutes: 6,
		title: {
			en: 'Crochet gauge: how yarn tension affects the beauty of your work',
			pt: 'Densidade do crochet: como a tensão do fio influencia a beleza da peça',
			ru: 'Плотность вязания крючком: как натяжение нити влияет на красоту изделия',
			uk: "Щільність в'язання гачком: як натяг нитки впливає на красу виробу"
		},
		excerpt: {
			en: 'Practical tips for beginners and my personal experience - Larisa, Larise creative studio',
			pt: 'Conselhos práticos para principiantes e a minha experiência pessoal - Larisa, atelier criativo Larise',
			ru: 'Практические советы начинающим и мой личный опыт - Лариса, творческая мастерская Larise.',
			uk: 'Практичні поради для початківців і мій особистий досвід - Лариса, творча майстерня Larise'
		},
		body: [
			{
				type: 'p',
				text: {
					en: 'Crochet is a wonderful craft. A simple thread gradually becomes beautiful patterns, openwork fabrics and all kinds of creations. But why do two crocheters using the same yarn, hook and pattern sometimes achieve different dimensions? One reason is gauge.',
					pt: 'Fazer crochet é uma atividade fascinante. A partir de um simples fio vão surgindo belos motivos, trabalhos rendados e peças muito variadas. Mas porque é que duas pessoas, utilizando o mesmo fio, a mesma agulha e o mesmo esquema, obtêm por vezes dimensões diferentes? Uma das razões é a densidade do crochet.',
					ru: 'Вязание крючком - удивительное занятие. Из обычной нити постепенно появляются красивые узоры, ажурные полотна и самые разнообразные изделия. Но почему две мастерицы, используя одинаковую пряжу, один крючок и одну схему, иногда получают разные размеры? Одна из причин - плотность вязания.',
					uk: "В'язання гачком - дивовижне заняття. Зі звичайної нитки поступово народжуються красиві візерунки, ажурні полотна та найрізноманітніші вироби. Але чому дві майстрині, використовуючи однакову пряжу, той самий гачок і схему, іноді отримують різні розміри? Одна з причин - щільність в'язання."
				}
			},
			{
				type: 'img',
				src: '/images/journal/crochet-gauge-and-tension/01-crochet-process.webp',
				linkPath: '/products/lace-phone-pouch/',
				width: 717,
				height: 1536,
				alt: {
					en: 'The Olya-la lace bag in progress',
					pt: 'Mala rendada Olya-la em execução',
					ru: 'Ажурная сумочка «Оля-ля» в процессе вязания',
					uk: "Ажурна сумочка «Оля-ля» у процесі в'язання"
				},
				caption: {
					en: 'The Olya-la lace bag in progress: dense and airy elements come together in one pattern. Photo from my studio.',
					pt: 'A mala rendada «Olya-la» em execução: elementos compactos e abertos combinam-se no mesmo motivo. Fotografia do meu atelier.',
					ru: 'Ажурная сумочка «Оля-ля» в процессе работы: в одном узоре сочетаются плотные и воздушные элементы. Фото из моей мастерской.',
					uk: 'Ажурна сумочка «Оля-ля» у процесі роботи: в одному візерунку поєднуються щільні та повітряні елементи. Фото з моєї майстерні.'
				}
			},
			{
				type: 'h2',
				text: {
					en: 'What is crochet gauge?',
					pt: 'O que é a densidade do crochet?',
					ru: 'Что такое плотность вязания?',
					uk: "Що таке щільність в'язання?"
				}
			},
			{
				type: 'p',
				text: {
					en: 'Gauge is the number of stitches and rows in a given area of fabric. It is usually specified for a **10 × 10 cm** square. For example, **20 stitches × 12 rows = 10 × 10 cm** means that 20 stitches fit across ten centimetres and 12 rows fit vertically.',
					pt: 'A densidade é o número de pontos e carreiras numa determinada área do trabalho. Normalmente indica-se para um quadrado de **10 × 10 cm**. Por exemplo, **20 pontos × 12 carreiras = 10 × 10 cm** significa que cabem 20 pontos em dez centímetros de largura e 12 carreiras em altura.',
					ru: 'Плотность вязания - количество петель (или столбиков) и рядов на определённом участке полотна. Обычно её указывают для квадрата **10 × 10 см**. Например, запись **20 столбиков × 12 рядов = 10 × 10 см** означает, что на десяти сантиметрах по ширине помещается 20 столбиков, а по высоте - 12 рядов.',
					uk: "Щільність в'язання - кількість петель (або стовпчиків) і рядів на певній ділянці полотна. Зазвичай її зазначають для квадрата **10 × 10 см**. Наприклад, запис **20 стовпчиків × 12 рядів = 10 × 10 см** означає, що на десяти сантиметрах завширшки вміщується 20 стовпчиків, а заввишки - 12 рядів."
				}
			},
			{
				type: 'p',
				text: {
					en: 'These figures depend on the yarn, hook size, pattern and individual crochet technique. That is why I always check my gauge before starting a large project.',
					pt: 'Estes valores dependem do fio, do tamanho da agulha, do motivo e da forma individual de fazer crochet. Por isso, verifico sempre a minha densidade antes de iniciar uma peça grande.',
					ru: 'Эти цифры зависят от пряжи, размера крючка, узора и манеры вязания. Поэтому перед большим изделием я обязательно проверяю свою плотность.',
					uk: "Ці показники залежать від пряжі, розміру гачка, візерунка та індивідуальної манери в'язання. Тому перед початком великого виробу я обов'язково перевіряю свою щільність."
				}
			},
			{
				type: 'h2',
				text: {
					en: 'Yarn tension and gauge are not the same',
					pt: 'A tensão do fio e a densidade não são a mesma coisa',
					ru: 'Натяжение нити и плотность - не одно и то же',
					uk: 'Натяг нитки та щільність - не одне й те саме'
				}
			},
			{
				type: 'p',
				text: {
					en: 'Tension is how tightly we hold the working yarn. Gauge is the result: the number of stitches and rows in a given area. Tight tension often produces smaller stitches; looser tension produces larger ones. Hook size, stitch height and yarn characteristics also affect the result.',
					pt: 'A tensão corresponde à força com que seguramos o fio de trabalho. A densidade é o resultado: quantos pontos e carreiras cabem numa determinada área. Uma tensão elevada tende a produzir pontos menores; uma tensão mais solta, pontos maiores. O tamanho da agulha, a altura dos pontos e as características do fio também influenciam o resultado.',
					ru: 'Натяжение - это то, насколько сильно мы удерживаем рабочую нить. Плотность - результат: сколько петель и рядов получается на заданной площади. При сильном натяжении петли часто становятся мельче; при свободном - крупнее. Но на размер также влияют крючок, высота петель и особенности нити.',
					uk: 'Натяг - це те, наскільки сильно ми утримуємо робочу нитку. Щільність - результат: скільки петель і рядів виходить на заданій площі. За сильного натягу петлі часто стають меншими, за вільного - більшими. Але на розмір також впливають гачок, висота петель та особливості нитки.'
				}
			},
			{
				type: 'p',
				text: {
					en: 'For me, the key is to **choose a gauge suited to the yarn and pattern**, then keep the stitches even throughout the work.',
					pt: 'Para mim, o essencial é **adaptar a densidade ao fio e ao motivo** e manter os pontos uniformes ao longo do trabalho.',
					ru: 'Для меня главное - **подбирать плотность под нитки и узор**, а затем поддерживать равномерность петель в ходе работы.',
					uk: 'Для мене головне - **добирати щільність відповідно до ниток і візерунка**, а потім підтримувати рівномірність петель упродовж роботи.'
				}
			},
			{
				type: 'img',
				src: '/images/journal/crochet-gauge-and-tension/02-crochet-closeup.webp',
				width: 1280,
				height: 1380,
				alt: {
					en: 'Close-up of stitches and a 1.00 mm hook',
					pt: 'Pormenor dos pontos e da agulha de 1,00 mm',
					ru: 'Крупный план петель и крючка 1,00 мм',
					uk: 'Петлі та гачок 1,00 мм крупним планом'
				},
				caption: {
					en: 'The beginning of the lace pattern for the Olya-la bag: individual stitches and the 1.00 mm hook are visible.',
					pt: 'Início do motivo rendado da mala «Olya-la»: podem observar-se os pontos individuais e a agulha de 1,00 mm.',
					ru: 'Начало ажурного узора для сумочки «Оля-ля»: здесь можно рассмотреть отдельные петли и крючок 1,00 мм.',
					uk: 'Початок ажурного візерунка для сумочки «Оля-ля»: тут можна роздивитися окремі петлі та гачок 1,00 мм.'
				}
			},
			{
				type: 'h2',
				text: {
					en: 'Different projects need different gauges',
					pt: 'Peças diferentes exigem densidades diferentes',
					ru: 'Для разных изделий нужна разная плотность',
					uk: 'Для різних виробів потрібна різна щільність'
				}
			},
			{
				type: 'p',
				text: {
					en: '**Lace top.** I want the pattern to open up beautifully while the fabric remains soft and flexible.',
					pt: '**Blusa rendada.** Quero que o motivo se destaque e que o tecido permaneça macio e flexível.',
					ru: '**Ажурная кофточка.** Хочется, чтобы узор раскрылся, а полотно оставалось мягким и пластичным.',
					uk: "**Ажурна кофтинка.** Хочеться, щоб візерунок розкрився, а полотно залишалося м'яким і пластичним."
				}
			},
			{
				type: 'p',
				text: {
					en: '**Summer bucket hat.** Shape matters: some designs benefit from a denser fabric.',
					pt: '**Chapéu de verão.** É importante ter em conta a forma: alguns modelos beneficiam de um tecido mais compacto.',
					ru: '**Летняя панамка.** Важно учитывать форму: некоторым моделям подходит более плотное полотно.',
					uk: '**Літня панамка.** Важливо враховувати форму: деяким моделям підходить щільніше полотно.'
				}
			},
			{
				type: 'p',
				text: {
					en: '**Bag.** Gauge depends on construction. A lace design can be airy, while a structured bag needs firmer sides.',
					pt: '**Mala.** A densidade depende da construção. Um modelo rendado pode ser leve e aberto, enquanto uma mala estruturada precisa de paredes mais firmes.',
					ru: '**Сумочка.** Плотность зависит от конструкции. Ажурная модель может быть воздушной, а для плотной сумки нужны более устойчивые стенки.',
					uk: '**Сумочка.** Щільність залежить від конструкції. Ажурна модель може бути повітряною, а для щільної сумки потрібні стійкіші стінки.'
				}
			},
			{
				type: 'p',
				text: {
					en: 'There is no single correct gauge for every project. What matters is finding the right one for your creation.',
					pt: 'Não existe uma única densidade correta para todas as peças. O importante é encontrar a adequada ao seu projeto.',
					ru: 'Единственной «правильной» плотности для всех вещей нет. Важно, чтобы она подходила именно вашему изделию.',
					uk: 'Єдиної правильної щільності для всіх речей немає. Важливо, щоб вона підходила саме вашому виробу.'
				}
			},
			{
				type: 'h2',
				text: {
					en: 'Why I always start with a swatch',
					pt: 'Porque começo sempre por uma amostra',
					ru: 'Почему я всегда начинаю с образца',
					uk: 'Чому я завжди починаю зі зразка'
				}
			},
			{
				type: 'p',
				text: {
					en: 'Before crocheting a new top, skirt or other item, I make a swatch in the chosen pattern. I observe how the yarn behaves, measure the result and calculate the number of stitches and rows based on the dimensions in centimetres.',
					pt: 'Antes de fazer uma nova blusa, saia ou outra peça, faço uma amostra do motivo escolhido. Observo o comportamento do fio, meço o resultado e calculo o número de pontos e carreiras a partir das dimensões em centímetros.',
					ru: 'Прежде чем вязать новую кофточку, юбку или другое изделие, я делаю образец выбранного узора. Смотрю, как ведёт себя нить, измеряю результат и рассчитываю количество петель и рядов в сантиметрах.',
					uk: "Перш ніж в'язати нову кофтинку, спідницю чи інший виріб, я роблю зразок обраного візерунка. Дивлюся, як поводиться нитка, вимірюю результат і розраховую кількість петель та рядів за розмірами в сантиметрах."
				}
			},
			{
				type: 'p',
				text: {
					en: 'Sometimes I realise during the work that something needs changing. I may unravel it and start again. For me, **accuracy and neatness** matter most, even if they take more time. I encourage beginners not to be afraid of reworking a piece: it is part of learning.',
					pt: 'Por vezes, durante o trabalho, percebo que é necessário alterar alguma coisa. Posso então desmanchar o trabalho e começar de novo. Para mim, o mais importante é a **precisão e o cuidado**, mesmo que seja necessário mais tempo. Aconselho também quem está a começar a não ter medo de refazer: faz parte da aprendizagem.',
					ru: 'Иногда уже в процессе становится ясно, что нужно что-то изменить. Тогда я могу распустить работу и начать сначала. Для меня главное - **правильность и аккуратность**, даже если на это потребуется больше времени. Начинающим мастерицам я тоже советую не бояться переделывать: это часть обучения.',
					uk: 'Іноді вже в процесі стає зрозуміло, що потрібно щось змінити. Тоді я можу розпустити роботу й почати спочатку. Для мене головне - **правильність та акуратність**, навіть якщо це потребуватиме більше часу. Майстриням-початківцям я також раджу не боятися переробляти: це частина навчання.'
				}
			},
			{
				type: 'h2',
				text: {
					en: 'How to measure crochet gauge: step by step',
					pt: 'Como medir a densidade do crochet: passo a passo',
					ru: 'Как измерить плотность вязания: пошагово',
					uk: "Як виміряти щільність в'язання: покроково"
				}
			},
			{
				type: 'p',
				text: {
					en: '1. **Use the same yarn and hook** you will use for the project.',
					pt: '1. **Utilize o mesmo fio e a mesma agulha** que vai usar na peça.',
					ru: '1. **Возьмите ту же пряжу и крючок**, которыми будете вязать изделие.',
					uk: "1. **Візьміть ту саму пряжу й гачок**, якими в'язатимете виріб."
				}
			},
			{
				type: 'p',
				text: {
					en: '2. **Make a swatch** in the chosen pattern, preferably about 15 × 15 cm, so you can measure the centre without including the edges.',
					pt: '2. **Faça uma amostra** com o motivo escolhido, de preferência com cerca de 15 × 15 cm, para poder medir o centro sem incluir os bordos.',
					ru: '2. **Свяжите образец** выбранным узором, желательно около 15 × 15 см: так удобнее измерять середину, не захватывая края.',
					uk: "2. **Зв'яжіть зразок** обраним візерунком, бажано приблизно 15 × 15 см: так зручніше вимірювати середину, не захоплюючи краї."
				}
			},
			{
				type: 'p',
				text: {
					en: '3. **Prepare the swatch.** For clothing, wash and dry it as you would the finished garment, then lay it flat without stretching.',
					pt: '3. **Prepare a amostra.** Para vestuário, é útil lavá-la e secá-la como fará com a peça acabada; depois, coloque-a numa superfície plana sem a esticar.',
					ru: '3. **Подготовьте образец.** Для одежды полезно постирать и высушить его так, как будете ухаживать за готовой вещью; затем разложить без растягивания.',
					uk: '3. **Підготуйте зразок.** Для одягу корисно випрати й висушити його так, як доглядатимете за готовою річчю; потім розкласти, не розтягуючи.'
				}
			},
			{
				type: 'p',
				text: {
					en: '4. **Measure the central 10 × 10 cm area.** Count stitches across and rows vertically.',
					pt: '4. **Meça a zona central de 10 × 10 cm.** Conte os pontos na largura e as carreiras na altura.',
					ru: '4. **Измерьте центральный участок 10 × 10 см.** Посчитайте столбики по ширине и ряды по высоте.',
					uk: '4. **Виміряйте центральну ділянку 10 × 10 см.** Порахуйте стовпчики за шириною та ряди за висотою.'
				}
			},
			{
				type: 'p',
				text: {
					en: '5. **Record the result** and use it in your calculations. For lace patterns, counting complete pattern repeats can be easier.',
					pt: '5. **Registe o resultado** e utilize-o nos cálculos. Nos motivos rendados, por vezes é mais fácil contar as repetições completas do motivo.',
					ru: '5. **Запишите результат** и используйте его в расчётах. В ажурных узорах иногда удобнее считать целые раппорты рисунка.',
					uk: '5. **Запишіть результат** і використовуйте його в розрахунках. В ажурних візерунках іноді зручніше рахувати цілі рапорти.'
				}
			},
			{
				type: 'img',
				src: {
					en: '/images/journal/crochet-gauge-and-tension/03-gauge-guide-en.webp',
					pt: '/images/journal/crochet-gauge-and-tension/03-gauge-guide-pt.webp',
					ru: '/images/journal/crochet-gauge-and-tension/03-gauge-guide-ru.webp',
					uk: '/images/journal/crochet-gauge-and-tension/03-gauge-guide-uk.webp'
				},
				width: 1280,
				height: 853,
				alt: {
					en: 'Crochet gauge measurement guide',
					pt: 'Guia de medição da densidade do crochet',
					ru: 'Схема измерения плотности вязания',
					uk: "Схема вимірювання щільності в'язання"
				},
				caption: {
					en: 'Teaching illustration: central 10 × 10 cm area. The 22 stitches and 14 rows are an illustrative example, not measurements of the pictured swatch.',
					pt: 'Ilustração didática: zona central de 10 × 10 cm. Os 22 pontos e as 14 carreiras são um exemplo ilustrativo, não uma medição da amostra representada.',
					ru: 'Учебная иллюстрация: центральный участок 10 × 10 см. Числа 22 петли и 14 рядов приведены как условный пример, а не измерение изображённого образца.',
					uk: 'Навчальна ілюстрація: центральна ділянка 10 × 10 см. Числа 22 петлі та 14 рядів наведено як умовний приклад, а не як вимірювання зображеного зразка.'
				}
			},
			{
				type: 'h2',
				text: {
					en: 'Example stitch calculation',
					pt: 'Exemplo de cálculo dos pontos',
					ru: 'Пример расчёта петель',
					uk: 'Приклад розрахунку петель'
				}
			},
			{
				type: 'p',
				text: {
					en: 'Suppose your swatch has **22 stitches per 10 cm** and your desired piece is **40 cm** wide.',
					pt: 'Suponhamos que a amostra tem **22 pontos em 10 cm** e que a largura pretendida é de **40 cm**.',
					ru: 'Допустим, образец показал **22 столбика на 10 см**, а нужная ширина детали - **40 см**.',
					uk: 'Припустімо, зразок показав **22 стовпчики на 10 см**, а потрібна ширина деталі - **40 см**.'
				}
			},
			{
				type: 'p',
				text: {
					en: '**22 ÷ 10 = 2.2 stitches per centimetre.**',
					pt: '**22 ÷ 10 = 2,2 pontos por centímetro.**',
					ru: '**22 ÷ 10 = 2,2 столбика на сантиметр.**',
					uk: '**22 ÷ 10 = 2,2 стовпчика на сантиметр.**'
				}
			},
			{
				type: 'p',
				text: {
					en: '**2.2 × 40 = 88 stitches.**',
					pt: '**2,2 × 40 = 88 pontos.**',
					ru: '**2,2 × 40 = 88 столбиков.**',
					uk: '**2,2 × 40 = 88 стовпчиків.**'
				}
			},
			{
				type: 'p',
				text: {
					en: 'You will need approximately 88 stitches. If the pattern has a repeat, adjust the stitch count to accommodate it, adding symmetry and edge stitches where necessary. For clothing, also allow for ease.',
					pt: 'Serão necessários aproximadamente 88 pontos. Se o motivo tiver uma repetição, ajuste o número de pontos a essa repetição, acrescentando, se necessário, pontos de simetria e de bordo. No vestuário, tenha também em conta a folga de movimento.',
					ru: 'Значит, ориентировочно потребуется 88 столбиков. Если узор имеет раппорт, количество петель нужно согласовать с его повторением, добавив при необходимости петли симметрии и кромки. Для одежды также учитывают свободу облегания.',
					uk: 'Отже, орієнтовно знадобиться 88 стовпчиків. Якщо візерунок має рапорт, кількість петель потрібно узгодити з його повторенням, додавши за потреби петлі симетрії та крайові петлі. Для одягу також враховують свободу облягання.'
				}
			},
			{
				type: 'h2',
				text: {
					en: 'If your gauge does not match the pattern',
					pt: 'Se a densidade não corresponder à indicada no esquema',
					ru: 'Если плотность не совпала с описанием',
					uk: 'Якщо щільність не збігається з описом'
				}
			},
			{
				type: 'p',
				text: {
					en: 'If the pattern requires 20 stitches per 10 cm but you have 24, your stitches are smaller: try a slightly larger hook. If you have 17, your stitches are larger: try a smaller hook. Make a new swatch after changing hooks and check not only width but also row height, softness and appearance.',
					pt: 'Se o esquema pedir 20 pontos em 10 cm e obtiver 24, os seus pontos são menores: experimente uma agulha ligeiramente maior. Se obtiver 17, os pontos são maiores: experimente uma agulha menor. Faça uma nova amostra após mudar de agulha e verifique não só a largura, mas também a altura das carreiras, a suavidade e o aspeto do motivo.',
					ru: 'Если по схеме требуется 20 столбиков на 10 см, а у вас получилось 24, петли мельче - попробуйте крючок немного больше. Если получилось 17, петли крупнее - попробуйте крючок меньше. После смены крючка свяжите новый образец и проверьте не только ширину, но и высоту рядов, мягкость и внешний вид узора.',
					uk: "Якщо за схемою потрібно 20 стовпчиків на 10 см, а у вас вийшло 24, петлі менші - спробуйте трохи більший гачок. Якщо вийшло 17, петлі більші - спробуйте менший гачок. Після зміни гачка зв'яжіть новий зразок і перевірте не лише ширину, а й висоту рядів, м'якість і вигляд візерунка."
				}
			},
			{
				type: 'h2',
				text: {
					en: 'Why yarn matters',
					pt: 'Porque é importante ter em conta o fio',
					ru: 'Почему важно учитывать пряжу',
					uk: 'Чому важливо враховувати пряжу'
				}
			},
			{
				type: 'p',
				text: {
					en: 'Different yarns behave differently in fabric. Smooth mercerised cotton, for example, highlights lace patterns beautifully. However, a large cotton garment may stretch under its own weight, so consider this at the swatch stage for tops and skirts.',
					pt: 'Os fios comportam-se de formas diferentes. Por exemplo, o algodão mercerizado, com a sua superfície lisa, realça os motivos rendados. No entanto, uma peça grande de algodão pode alongar-se com o próprio peso, pelo que convém considerar este aspeto na amostra de blusas e saias.',
					ru: 'Разные нити по-разному ведут себя в полотне. Например, гладкий мерсеризованный хлопок красиво подчёркивает ажурные узоры. Но большое хлопковое изделие может вытягиваться под собственным весом, поэтому для кофточек и юбок полезно учитывать это ещё на этапе образца.',
					uk: 'Різні нитки по-різному поводяться в полотні. Наприклад, гладка мерсеризована бавовна гарно підкреслює ажурні візерунки. Але великий бавовняний виріб може витягуватися під власною вагою, тому для кофтинок і спідниць корисно врахувати це ще на етапі зразка.'
				}
			},
			{
				type: 'p',
				text: {
					en: 'I discuss this material in more detail in another article:',
					pt: 'Falo deste material com mais pormenor noutro artigo:',
					ru: 'Об этом материале я подробнее рассказываю в другой статье:',
					uk: 'Про цей матеріал я докладніше розповідаю в іншій статті:'
				}
			},
			{
				type: 'link',
				path: '/journal/mercerized-cotton-crochet/',
				text: {
					en: 'Mercerised cotton: why I love crocheting with it →',
					pt: 'Algodão mercerizado: porque gosto de fazer crochet com este fio →',
					ru: 'Мерсеризованный хлопок: почему я люблю вязать из него крючком →',
					uk: "Мерсеризована бавовна: чому я люблю в'язати з неї гачком →"
				}
			},
			{
				type: 'h2',
				text: {
					en: 'Breaks matter too',
					pt: 'As pausas também são importantes',
					ru: 'Перерывы тоже важны',
					uk: 'Перерви також важливі'
				}
			},
			{
				type: 'p',
				text: {
					en: 'When I am excited about a new top or bucket hat, I want to see the result quickly and sometimes spend more time crocheting. Still, it is better to take breaks so that hands, shoulders and eyes can rest. Fatigue can also change your usual yarn tension.',
					pt: 'Quando me entusiasmo com uma nova blusa ou um chapéu de verão, quero ver rapidamente o resultado e, por vezes, dedico mais tempo ao crochet. Ainda assim, é melhor fazer pausas para descansar as mãos, os ombros e os olhos. O cansaço também pode alterar a tensão habitual do fio.',
					ru: 'Когда я увлекаюсь новой кофточкой или панамкой, хочется поскорее увидеть результат - и я иногда уделяю вязанию больше времени. Но всё же лучше делать перерывы, чтобы отдыхали руки, плечи и глаза. При усталости привычное натяжение нити тоже может меняться.',
					uk: "Коли я захоплююся новою кофтинкою чи панамкою, хочеться швидше побачити результат - і я іноді приділяю в'язанню більше часу. Але все ж краще робити перерви, щоб відпочивали руки, плечі й очі. Через втому звичний натяг нитки також може змінюватися."
				}
			},
			{
				type: 'h2',
				text: {
					en: 'My advice for beginners',
					pt: 'Os meus conselhos para principiantes',
					ru: 'Мои советы начинающим',
					uk: 'Мої поради початківцям'
				}
			},
			{
				type: 'p',
				text: {
					en: 'Do not rush; learn to make even stitches. Check your swatch, especially when dimensions matter. Observe how the chosen yarn behaves in the pattern. Do not be afraid to unravel an unsuccessful section and start again. And always make time to rest.',
					pt: 'Não tenha pressa; aprenda a fazer pontos uniformes. Verifique a amostra, sobretudo quando as dimensões são importantes. Observe como o fio escolhido se comporta no motivo. Não tenha medo de desmanchar uma parte que não ficou bem e começar de novo. Reserve sempre tempo para descansar.',
					ru: 'Не торопитесь, учитесь делать ровные петли. Проверяйте образец, особенно если важны размеры. Смотрите, как выбранная нить ведёт себя в узоре. Не бойтесь распустить неудачный участок и начать заново. И обязательно оставляйте время для отдыха.',
					uk: "Не поспішайте, вчіться робити рівні петлі. Перевіряйте зразок, особливо якщо важливі розміри. Спостерігайте, як обрана нитка поводиться у візерунку. Не бійтеся розпустити невдалу ділянку й почати заново. І обов'язково залишайте час для відпочинку."
				}
			},
			{
				type: 'h2',
				text: {
					en: 'Beauty begins with small details',
					pt: 'A beleza começa nos pequenos pormenores',
					ru: 'Красота начинается с маленьких деталей',
					uk: 'Краса починається з маленьких деталей'
				}
			},
			{
				type: 'p',
				text: {
					en: 'The choice of yarn, hook, pattern and accurate calculations gradually come together in a finished piece. Even if several rows need reworking, the effort is not wasted: every experience helps us understand the material and improve our skills.',
					pt: 'A escolha do fio, da agulha, do motivo e os cálculos corretos vão dando forma à peça acabada. Mesmo quando é necessário refazer algumas carreiras, o esforço não é em vão: cada experiência ajuda a compreender melhor o material e a aperfeiçoar a técnica.',
					ru: 'Выбор нити, крючка, узора и правильные расчёты постепенно складываются в готовую вещь. Даже если приходится переделать несколько рядов, это не напрасная работа: каждый такой опыт помогает лучше понять материал и совершенствовать мастерство.',
					uk: 'Вибір нитки, гачка, візерунка та правильні розрахунки поступово складаються в готову річ. Навіть якщо доводиться переробити кілька рядів, це не марна робота: кожен такий досвід допомагає краще зрозуміти матеріал і вдосконалювати майстерність.'
				}
			},
			{
				type: 'p',
				text: {
					en: 'I wish you beautiful patterns, even stitches and joy in every new project! Warm wishes, Larisa, Larise creative studio',
					pt: 'Desejo-lhe belos motivos, pontos uniformes e muita alegria em cada novo projeto! Com carinho, Larisa, Atelier criativo Larise',
					ru: 'Желаю вам красивых узоров, ровных петелек и радости от каждой новой работы! С теплом, Лариса, творческая мастерская Larise',
					uk: 'Бажаю вам красивих візерунків, рівних петель і радості від кожної нової роботи! З теплом, Лариса, Творча майстерня Larise'
				}
			}
		]
	},
	{
		slug: 'lace-phone-pouch',
		tagKey: 'journal_tagWorkshop',
		date: '2026-10-22',
		readMinutes: 5,
		title: {
			en: 'From a lace idea to a phone pouch. Oh-la-la! ❤️',
			pt: 'De uma ideia rendada a uma bolsa para telemóvel. Oh-la-la! ❤️',
			ru: 'От кружевной идеи до сумочки для телефона. И Оля-ля! ❤️',
			uk: 'Від ажурної ідеї до сумочки для телефону. І Оля-ля! ❤️'
		},
		excerpt: {
			en: 'How a heart-shaped lace pattern turned into a phone pouch - with a felt lining, a twisted cord strap and tiny rose buttons.',
			pt: 'Como um padrão rendado em forma de coração se tornou numa bolsa para telemóvel - com forro em feltro, alça de cordão trançado e botões em forma de rosa.',
			ru: 'Как кружевная схема в форме сердечка превратилась в ажурную сумочку для телефона - с фетровой подкладкой, витым шнуром и пуговицами-розочками.',
			uk: 'Як ажурна схема у формі сердечка перетворилася на сумочку для телефону - з фетровою підкладкою, витим шнуром і ґудзиками-трояндочками.'
		},
		body: [
			{
				type: 'img',
				src: '/images/journal/lace-phone-pouch/01-finished-bag.webp',
				width: 1024,
				height: 1536,
				alt: {
					en: 'The finished lace phone pouch with a long twisted-cord strap',
					pt: 'A bolsa rendada para telemóvel terminada, com alça longa de cordão trançado',
					ru: 'Готовая ажурная сумочка для телефона с длинной витой ручкой',
					uk: 'Готова ажурна сумочка для телефону з довгою витою ручкою'
				}
			},
			{
				type: 'p',
				text: {
					en: 'Sometimes a new piece begins completely unexpectedly. You see a beautiful pattern, admire it, and think: "Why not give it a try?"',
					pt: 'Por vezes, uma peça nova começa de forma completamente inesperada. Vemos um padrão bonito, ficamos a admirá-lo e pensamos: "E porque não tentar?"',
					ru: 'Иногда новая работа начинается совершенно неожиданно. Увидишь красивый узор, залюбуешься и подумаешь: «А почему бы не попробовать?»',
					uk: 'Іноді нова робота починається зовсім несподівано. Побачиш красивий візерунок, замилуєшся і подумаєш: «А чому б не спробувати?»'
				}
			},
			{
				type: 'p',
				text: {
					en: "That's exactly how the story of my new little bag began.",
					pt: 'Foi assim que começou também a história da minha nova bolsa.',
					ru: 'Вот так началась и история моей новой сумочки.',
					uk: 'Так почалася і історія моєї нової сумочки.'
				}
			},
			{
				type: 'h2',
				text: {
					en: 'It all started with a lace heart',
					pt: 'Tudo começou com um coração de crochê',
					ru: 'Всё началось с кружевного сердечка',
					uk: 'Все почалося з ажурного сердечка'
				}
			},
			{
				type: 'p',
				text: {
					en: 'One day I came across a pattern for an unusual crocheted bag. Delicate, lacy, with beautiful scalloped edges, it caught my eye right away. I especially loved its shape - it looked a little like a heart.',
					pt: 'Um dia encontrei um padrão para uma bolsa de crochê pouco comum. Delicada, rendada, com bordas bonitas em forma de concha, chamou-me logo a atenção. Gostei especialmente da sua forma - parecida com um coração.',
					ru: 'Однажды мне попалась схема необычной сумочки, связанной крючком. Нежная, ажурная, с красивыми кружевными краями, она сразу привлекла моё внимание. Особенно понравилась её форма - немного напоминающая сердечко.',
					uk: "Якось мені потрапила схема незвичної сумочки, зв'язаної гачком. Нiжна, ажурна, з гарними мереживними краями, вона відразу привернула мою увагу. Особливо сподобалася її форма - трохи схожа на сердечко."
				}
			},
			{
				type: 'img',
				src: '/images/journal/lace-phone-pouch/02-pattern-idea.webp',
				width: 853,
				height: 1280,
				alt: {
					en: 'The crochet chart for the heart pattern, with a stitch-symbol legend, that started the idea',
					pt: 'O esquema de crochê do coração, com legenda de pontos, que deu origem à ideia',
					ru: 'Схема вязания сердечка с условными обозначениями, с которой началась идея',
					uk: "Схема в'язання сердечка з умовними позначеннями, з якої почалася ідея"
				}
			},
			{
				type: 'p',
				text: {
					en: 'But looking at the pattern, I started thinking: "What beauty! What if I made a bag like this not just pretty, but useful too?"',
					pt: 'Mas, ao olhar para o padrão, pensei: "Que lindo! E se fizesse uma bolsa assim não só bonita, mas também útil?"',
					ru: 'Но, рассматривая схему, я задумалась: «Какая красота! А что, если сделать такую сумочку не только нарядной, но и полезной?»',
					uk: 'Але, розглядаючи схему, я задумалася: «Яка краса! А що, якщо зробити таку сумочку не тільки гарною, а й корисною?»'
				}
			},
			{
				type: 'p',
				text: {
					en: 'For example, one you could carry a phone in. Sometimes you just want to go for a walk without a big bag, but you still need your phone close at hand.',
					pt: 'Por exemplo, uma em que se pudesse levar o telemóvel. Às vezes apetece sair para um passeio sem uma bolsa grande, mas o telemóvel continua a ser preciso à mão.',
					ru: 'Например, чтобы в ней можно было носить телефон. Ведь иногда так хочется выйти на прогулку налегке, не брать с собой большую сумку, а телефон всё-таки должен быть под рукой.',
					uk: 'Наприклад, щоб у ній можна було носити телефон. Бо іноді так хочеться вийти на прогулянку без великої сумки, а телефон все одно має бути під рукою.'
				}
			},
			{
				type: 'p',
				text: {
					en: "And that's when my little creative experiments began!",
					pt: 'E foi aí que começaram as minhas pequenas experiências criativas!',
					ru: 'И тут начались мои маленькие творческие эксперименты!',
					uk: 'І тут почалися мої маленькі творчі експерименти!'
				}
			},
			{
				type: 'h2',
				text: {
					en: 'When the pattern starts to change',
					pt: 'Quando o padrão começa a mudar',
					ru: 'Когда узор начинает меняться',
					uk: 'Коли візерунок починає змінюватися'
				}
			},
			{
				type: 'p',
				text: {
					en: 'The original design was very pretty, but quite airy and delicate. For a phone, a bag like that seemed too fragile to me.',
					pt: 'O desenho original era muito bonito, mas bastante leve e delicado. Para um telemóvel, essa bolsa pareceu-me demasiado frágil.',
					ru: 'Первоначальный рисунок был очень красивым, но довольно воздушным и нежным. Для телефона такая сумочка показалась мне слишком хрупкой.',
					uk: 'Первісний малюнок був дуже гарним, але досить повітряним і нiжним. Для телефону така сумочка здалася мені занадто крихкою.'
				}
			},
			{
				type: 'p',
				text: {
					en: 'So I decided to adjust the pattern a little: I added similar crochet elements and widened the lace to get the bag to the size I needed.',
					pt: 'Por isso decidi alterar um pouco o padrão: adicionei elementos de crochê semelhantes e alarguei o rendado para que a bolsa ficasse com o tamanho certo.',
					ru: 'Поэтому я решила немного изменить схему: добавила похожие элементы вязания и расширила ажурный узор, чтобы сумочка получилась нужного размера.',
					uk: "Тому я вирішила трохи змінити схему: додала схожі елементи в'язання і розширила ажурний візерунок, щоб сумочка вийшла потрібного розміру."
				}
			},
			{
				type: 'img',
				src: '/images/journal/lace-phone-pouch/03-start-of-crochet.webp',
				width: 1312,
				height: 1199,
				alt: {
					en: 'The first rows of the future bag, yarn and hook',
					pt: 'As primeiras carreiras da futura bolsa, fio e agulha',
					ru: 'Первые ряды будущей сумочки, нитки и крючок',
					uk: 'Перші ряди майбутньої сумочки, нитки та гачок'
				}
			},
			{
				type: 'p',
				text: {
					en: 'Stitch by stitch, row by row - and the lace fabric gradually took on a new shape. I wanted to keep the lightness and beauty of the original design, but make the bag more practical for everyday use.',
					pt: 'Ponto a ponto, carreira a carreira - e o tecido rendado foi ganhando pouco a pouco uma nova forma. Queria manter a leveza e a beleza do desenho original, mas tornar a bolsa mais prática para o dia a dia.',
					ru: 'Петелька за петелькой, ряд за рядом - и кружевное полотно постепенно приобретало новую форму. Мне хотелось сохранить лёгкость и красоту первоначального рисунка, но сделать сумочку более удобной для повседневного использования.',
					uk: 'Петелька за петелькою, ряд за рядом - і ажурне полотно поступово набувало нової форми. Мені хотілося зберегти легкість і красу первісного малюнка, але зробити сумочку зручнішою для повсякденного використання.'
				}
			},
			{
				type: 'img',
				src: '/images/journal/lace-phone-pouch/04-lace-pattern.webp',
				width: 1145,
				height: 1374,
				alt: {
					en: 'A lace detail of the future bag against a light background',
					pt: 'Um detalhe rendado da futura bolsa sobre um fundo claro',
					ru: 'Ажурная деталь будущей сумочки на светлом фоне',
					uk: 'Ажурна деталь майбутньої сумочки на світлому тлі'
				}
			},
			{
				type: 'p',
				text: {
					en: 'And I think it worked!',
					pt: 'E acho que resultou!',
					ru: 'И, кажется, у меня получилось!',
					uk: 'І, здається, у мене вийшло!'
				}
			},
			{
				type: 'h2',
				text: {
					en: 'A little secret inside',
					pt: 'Um pequeno segredo por dentro',
					ru: 'Маленький секрет внутри',
					uk: 'Маленький секрет усередині'
				}
			},
			{
				type: 'p',
				text: {
					en: 'Once the main part was ready, the next question came up: how do I protect the phone without hiding the pretty lace pattern?',
					pt: 'Quando a parte principal ficou pronta, surgiu a próxima questão: como proteger o telemóvel sem esconder o bonito padrão rendado?',
					ru: 'Когда основная часть была готова, возник следующий вопрос: как защитить телефон и при этом не закрыть красивый ажурный узор?',
					uk: 'Коли основна частина була готова, виникло наступне питання: як захистити телефон і при цьому не закрити гарний ажурний візерунок?'
				}
			},
			{
				type: 'p',
				text: {
					en: 'The solution turned out to be quite simple - felt! I made a light-coloured felt lining that gave the bag its shape and sturdiness.',
					pt: 'A solução acabou por ser bastante simples - feltro! Fiz um forro de feltro claro que deu à bolsa a sua forma e firmeza.',
					ru: 'Решение нашлось довольно простое - фетр! Я сделала светлую фетровую подкладку, которая придала сумочке форму и плотность.',
					uk: 'Рішення знайшлося досить просте - фетр! Я зробила світлу фетрову підкладку, яка надала сумочці форми і щільності.'
				}
			},
			{
				type: 'img',
				src: '/images/journal/lace-phone-pouch/06-lining-inside.webp',
				width: 1086,
				height: 1448,
				alt: {
					en: 'Inside the bag: the light felt lining and where the cord attaches',
					pt: 'Por dentro da bolsa: o forro de feltro claro e a fixação do cordão',
					ru: 'Внутри сумочки: светлая фетровая подкладка и крепление шнура',
					uk: 'Усередині сумочки: світла фетрова підкладка і кріплення шнура'
				}
			},
			{
				type: 'p',
				text: {
					en: "And a little miracle happened: against the light background, the lace pattern looked even more striking! Now the phone doesn't touch the lace crochet directly, and the bag itself holds its shape much better.",
					pt: 'E aconteceu um pequeno milagre: sobre o fundo claro, o padrão rendado ficou ainda mais expressivo! Agora o telemóvel já não toca diretamente no crochê rendado, e a própria bolsa mantém melhor a forma.',
					ru: 'И произошло маленькое чудо: на светлом фоне кружевной рисунок стал выглядеть ещё выразительнее! Теперь телефон не соприкасается непосредственно с ажурным вязанием, а сама сумочка лучше держит форму.',
					uk: "І сталося маленьке диво: на світлому тлі ажурний малюнок став виглядати ще виразніше! Тепер телефон не торкається безпосередньо ажурного в'язання, а сама сумочка краще тримає форму."
				}
			},
			{
				type: 'p',
				text: {
					en: 'Pretty? Yes! Practical? Also yes!',
					pt: 'Bonito? Sim! Prático? Também sim!',
					ru: 'Красиво? Да! Практично? Тоже да!',
					uk: 'Красиво? Так! Практично? Теж так!'
				}
			},
			{
				type: 'h2',
				text: {
					en: 'And what about the strap?',
					pt: 'E a alça?',
					ru: 'А как же ручка?',
					uk: 'А як же ручка?'
				}
			},
			{
				type: 'p',
				text: {
					en: 'The strap needed a bit of imagination too. I chose a beautiful twisted cord in a soft shade that matched the yarn colour.',
					pt: 'A alça também precisou de alguma imaginação. Escolhi um bonito cordão trançado num tom suave, a condizer com a cor do fio.',
					ru: 'С ручкой тоже пришлось немного пофантазировать. Я выбрала красивый витой шнур нежного оттенка, подходящего к цвету ниток.',
					uk: 'З ручкою теж довелося трохи поекспериментувати. Я обрала гарний витий шнур нiжного відтінку, що підходив до кольору ниток.'
				}
			},
			{
				type: 'img',
				src: '/images/journal/lace-phone-pouch/05-materials.webp',
				width: 1312,
				height: 1199,
				alt: {
					en: 'The yarn and twisted cord used for the bag',
					pt: 'O fio e o cordão trançado usados na bolsa',
					ru: 'Нитки и витой шнур, использованные для сумочки',
					uk: 'Нитки і витий шнур, використані для сумочки'
				}
			},
			{
				type: 'p',
				text: {
					en: 'To make the attachment neat, I placed the cord between the layers of the felt lining. Decorative metal connectors helped finish it off nicely and keep the twists together.',
					pt: 'Para que a fixação ficasse arrumada, coloquei o cordão entre as camadas do forro de feltro. Conectores metálicos decorativos ajudaram a acabá-lo bem e a manter as voltas juntas.',
					ru: 'Чтобы крепление получилось аккуратным, расположила шнур между деталями фетровой подкладки. А декоративные металлические соединители помогли красиво оформить его и удержать витки вместе.',
					uk: "Щоб кріплення вийшло акуратним, я розташувала шнур між деталями фетрової підкладки. А декоративні металеві з'єднувачі допомогли красиво оформити його і утримати витки разом."
				}
			},
			{
				type: 'p',
				text: {
					en: 'The result was a comfortable, long strap that lets the bag be worn over the shoulder.',
					pt: 'O resultado foi uma alça longa e confortável, que permite usar a bolsa a tiracolo.',
					ru: 'Получилась удобная длинная ручка, благодаря которой сумочку можно носить на плече.',
					uk: 'Вийшла зручна довга ручка, завдяки якій сумочку можна носити на плечі.'
				}
			},
			{
				type: 'h2',
				text: {
					en: 'The finishing touches - tiny roses',
					pt: 'Os últimos toques - pequenas rosas',
					ru: 'Последние штрихи - маленькие розочки',
					uk: 'Останні штрихи - маленькі трояндочки'
				}
			},
			{
				type: 'p',
				text: {
					en: 'And what would a lace bag be without a little decoration? For the clasp, I chose pretty sew-on metal buttons shaped like tiny roses. They suited the delicate pattern perfectly.',
					pt: 'E que bolsa rendada seria sem um pouco de decoração? Para o fecho, escolhi bonitos botões metálicos de costura em forma de pequenas rosas. Combinaram perfeitamente com o padrão delicado.',
					ru: 'Ну и какая же кружевная сумочка без украшений? Для застёжки я выбрала красивые пришивные металлические пуговицы в форме маленьких розочек. Они прекрасно подошли к нежному узору.',
					uk: 'Ну і яка ж ажурна сумочка без прикрас? Для застібки я обрала гарні металеві ґудзики у формі маленьких трояндочок. Вони чудово підійшли до нiжного візерунка.'
				}
			},
			{
				type: 'img',
				src: '/images/journal/lace-phone-pouch/07-flap-and-clasp.webp',
				width: 1086,
				height: 1448,
				alt: {
					en: 'The flap of the bag and the rose-shaped buttons, against a light background',
					pt: 'A pala da bolsa e os botões em forma de rosa, sobre um fundo claro',
					ru: 'Клапан сумочки и пришивные пуговицы-розочки на светлом фоне',
					uk: 'Клапан сумочки та ґудзики-трояндочки на світлому тлі'
				}
			},
			{
				type: 'p',
				text: {
					en: 'One more little rose decorated the bottom of the bag, like a final touch to this lace story.',
					pt: 'Mais uma pequena rosa decorou a parte inferior da bolsa, como um ponto final nesta história de crochê.',
					ru: 'Ещё одна розочка украсила нижнюю часть сумочки, словно поставив последнюю точку в этой кружевной истории.',
					uk: 'Ще одна трояндочка прикрасила нижню частину сумочки, наче поставивши останню крапку в цій ажурній історії.'
				}
			},
			{
				type: 'img',
				src: '/images/journal/lace-phone-pouch/08-back-side.webp',
				width: 1086,
				height: 1448,
				alt: {
					en: 'The back of the bag, with the flap neatly sewn on',
					pt: 'A parte de trás da bolsa, com a pala cosida com cuidado',
					ru: 'Обратная сторона сумочки с аккуратно пришитым клапаном',
					uk: 'Зворотна сторона сумочки з акуратно пришитим клапаном'
				}
			},
			{
				type: 'p',
				text: {
					en: 'And here I am, looking at the finished piece...',
					pt: 'E aqui estou eu, a olhar para a peça terminada...',
					ru: 'И вот я смотрю на готовую работу...',
					uk: 'І от я дивлюся на готову роботу...'
				}
			},
			{
				type: 'p',
				text: {
					en: '**Oh-la-la! The phone pouch is ready!** ❤️',
					pt: '**Oh-la-la! A bolsa para telemóvel está pronta!** ❤️',
					ru: '**Оля-ля! Сумочка для телефона готова!** ❤️',
					uk: '**І Оля-ля! Сумочка для телефону готова!** ❤️'
				}
			},
			{
				type: 'h2',
				text: {
					en: 'A small bag with a lot of character',
					pt: 'Uma bolsa pequena com muito carácter',
					ru: 'Маленькая сумочка с большим характером',
					uk: 'Маленька сумочка з великим характером'
				}
			},
			{
				type: 'p',
				text: {
					en: 'The result is a light, delicate, unusual little bag that combines lace beauty with practicality.',
					pt: 'O resultado é uma bolsa leve, delicada e pouco comum, que junta a beleza do crochê com a praticidade.',
					ru: 'Получилась лёгкая, нежная, необычная сумочка, в которой соединились кружевная красота и практичность.',
					uk: 'Вийшла легка, нiжна, незвичайна сумочка, в якій поєдналися ажурна краса і практичність.'
				}
			},
			{
				type: 'p',
				text: {
					en: '**Bag size - 21 × 21 cm. Strap length - 72 cm (along the full length of the cord).**',
					pt: '**Tamanho da bolsa - 21 × 21 cm. Comprimento da alça - 72 cm (ao longo de todo o cordão).**',
					ru: '**Размеры сумочки - 21 × 21 см. Длина ручки - 72 см (по всей длине шнура).**',
					uk: '**Розміри сумочки - 21 × 21 см. Довжина ручки - 72 см (по всій довжині шнура).**'
				}
			},
			{
				type: 'p',
				text: {
					en: "It's perfect for a walk, a summer getaway, meeting friends, or simply to add a little romance to an everyday look. And of course, a piece like this could make an unusual gift for someone close to you.",
					pt: 'É perfeita para um passeio, uma escapadela de verão, um encontro com amigas, ou simplesmente para dar um toque de romantismo a um look do dia a dia. E claro, uma peça assim pode ser um presente original para alguém especial.',
					ru: 'Она подойдёт для прогулки, летнего отдыха, встречи с подругами или просто для того, чтобы добавить немного романтики в повседневный образ. И, конечно, такая вещица может стать необычным подарком для близкого человека.',
					uk: 'Вона підійде для прогулянки, літнього відпочинку, зустрічі з подругами або просто щоб додати трохи романтики у повсякденний образ. І звісно, така річ може стати незвичайним подарунком для близької людини.'
				}
			},
			{
				type: 'img',
				src: '/images/journal/lace-phone-pouch/09-finished-bag-original.webp',
				width: 1024,
				height: 1536,
				alt: {
					en: 'The phone pouch out for a walk by the sea',
					pt: 'A bolsa para telemóvel num passeio à beira-mar',
					ru: 'Сумочка для телефона на прогулке у моря',
					uk: 'Сумочка для телефону на прогулянці біля моря'
				}
			},
			{
				type: 'p',
				text: {
					en: "But for me, the most interesting part of this story isn't even the finished bag - it's how one small idea gradually turned into another.",
					pt: 'Mas, para mim, a parte mais interessante desta história não é a bolsa terminada - é a forma como uma pequena ideia se foi transformando noutra, pouco a pouco.',
					ru: 'Но для меня самое интересное в этой истории даже не готовая сумочка, а то, как одна маленькая идея постепенно превращалась в другую.',
					uk: 'Але для мене найцікавіше в цій історії навіть не готова сумочка, а те, як одна маленька ідея поступово перетворювалася на іншу.'
				}
			},
			{
				type: 'p',
				text: {
					en: "Because handmade craft isn't just about following a pattern. It's also the chance to invent, to change things, to try, sometimes to unravel and start again. And to feel enormous joy when what you imagined finally comes together!",
					pt: 'Porque o trabalho manual não é só saber seguir um padrão. É também a oportunidade de inventar, alterar, experimentar, por vezes desfazer e começar de novo. E sentir uma enorme satisfação quando o que imaginámos finalmente resulta!',
					ru: 'Ведь рукоделие - это не только умение вязать по схеме. Это ещё и возможность придумывать, изменять, пробовать, иногда распускать и начинать заново. И получать огромное удовольствие, когда задуманное наконец получается!',
					uk: "Адже рукоділля - це не тільки вміння в'язати за схемою. Це ще й можливість вигадувати, змінювати, пробувати, іноді розпускати і починати знову. І отримувати величезне задоволення, коли задумане нарешті вдається!"
				}
			},
			{
				type: 'p',
				text: {
					en: '**These are exactly the little creative adventures I love about my workshop, Larise.** 🌷',
					pt: '**São exatamente estas pequenas aventuras criativas que adoro na minha oficina, Larise.** 🌷',
					ru: '**Вот за такие маленькие творческие приключения я и люблю свою мастерскую Larise.** 🌷',
					uk: '**Саме за такі маленькі творчі пригоди я і люблю свою майстерню Larise.** 🌷'
				}
			},
			{
				type: 'p',
				text: {
					en: 'You can see photos, details and availability of this bag in the catalogue.',
					pt: 'Pode ver fotografias, características e disponibilidade desta bolsa no catálogo.',
					ru: 'Посмотреть фотографии, характеристики и наличие этой сумочки можно в галерее.',
					uk: 'Переглянути фотографії, характеристики та наявність цієї сумочки можна в каталозі.'
				}
			},
			{
				type: 'link',
				path: '/products/lace-phone-pouch/',
				text: {
					en: 'View the bag →',
					pt: 'Ver a bolsa →',
					ru: 'Посмотреть сумочку →',
					uk: 'Переглянути сумочку →'
				}
			}
		]
	},
	{
		slug: 'mercerized-cotton-crochet',
		tagKey: 'journal_tagMaterials',
		date: '2026-11-17',
		readMinutes: 5,
		title: {
			en: 'Mercerised cotton: why I love crocheting with it',
			pt: 'Algodão mercerizado: porque gosto de crochear com ele',
			ru: 'Мерсеризованный хлопок: почему я люблю вязать из него крючком',
			uk: "Мерсеризована бавовна: чому я люблю в'язати з неї гачком"
		},
		excerpt: {
			en: 'The properties of the yarn, choosing a hook and a handmade summer set - the personal experience of Larise.',
			pt: 'As propriedades do fio, a escolha do crochê e um conjunto de verão feito à mão - a experiência pessoal de Larise.',
			ru: 'Свойства нити, выбор крючка и летний комплект ручной работы - личный опыт мастерицы Larise.',
			uk: 'Властивості нитки, вибір гачка і літній комплект ручної роботи - особистий досвід майстрині Larise.'
		},
		body: [
			{
				type: 'p',
				text: {
					en: 'Every new piece of mine begins with choosing the yarn. Sometimes the colour inspires me, sometimes an interesting pattern. And sometimes it is enough to take a little ball of yarn in my hands to imagine the future piece.',
					pt: 'Cada trabalho novo começa para mim com a escolha do fio. Às vezes inspira-me a cor, às vezes um padrão interessante. E há vezes em que basta pegar num novelo de fio para imaginar a peça futura.',
					ru: 'Каждая новая работа для меня начинается с выбора нити. Иногда вдохновляет цвет, иногда - интересный узор. А бывает, достаточно взять в руки моточек пряжи, чтобы представить будущую вещь.',
					uk: 'Кожна нова робота для мене починається з вибору нитки. Іноді надихає колір, іноді - цікавий візерунок. А буває, достатньо взяти в руки моточок пряжі, щоб уявити майбутню річ.'
				}
			},
			{
				type: 'p',
				text: {
					en: 'A special place in my work belongs to mercerised cotton. I love its smooth surface, its delicate sheen, and how expressively it looks in openwork crochet.',
					pt: 'Um lugar especial no meu trabalho pertence ao algodão mercerizado. Amo a sua superfície lisa, o brilho delicado e a forma expressiva como se destaca no croché rendado.',
					ru: 'Особое место в моём творчестве занимает мерсеризованный хлопок. Я люблю его гладкую поверхность, деликатный блеск и то, как выразительно он смотрится в ажурном вязании крючком.',
					uk: "Особливе місце в моїй творчості посідає мерсеризована бавовна. Я люблю її гладку поверхню, делікатний блиск і те, як виразно вона виглядає в ажурному в'язанні гачком."
				}
			},
			{
				type: 'h2',
				text: {
					en: 'What is mercerised cotton?',
					pt: 'O que é o algodão mercerizado?',
					ru: 'Что такое мерсеризованный хлопок?',
					uk: 'Що таке мерсеризована бавовна?'
				}
			},
			{
				type: 'p',
				text: {
					en: 'Mercerised cotton is natural cotton that has undergone a special treatment. The method is named after the English chemist John Mercer, who proposed it in the 19th century. During the treatment the fibres are exposed to an alkali solution and then thoroughly washed.',
					pt: 'O algodão mercerizado é um algodão natural que passou por um tratamento especial. O método tem o nome do químico inglês John Mercer, que o propôs no século XIX. Durante o tratamento as fibras são expostas a uma solução alcalina e depois cuidadosamente lavadas.',
					ru: 'Мерсеризованный хлопок - это натуральный хлопок, прошедший специальную обработку. Метод назван в честь английского химика Джона Мерсера, предложившего его в XIX веке. При обработке волокна воздействуют щелочным раствором, затем тщательно промывают.',
					uk: 'Мерсеризована бавовна - це натуральна бавовна, що пройшла спеціальну обробку. Метод названо на честь англійського хіміка Джона Мерсера, який запропонував його в XIX столітті. При обробці волокна обробляють лужним розчином, потім ретельно промивають.'
				}
			},
			{
				type: 'p',
				text: {
					en: 'This treatment can strengthen the fibre, improve how it takes dyes, and give the yarn its characteristic soft sheen. At the same time, the material remains cotton.',
					pt: 'Este tratamento pode reforçar a fibra, melhorar a fixação dos corantes e dar ao fio o seu brilho suave característico. Ao mesmo tempo, o material continua a ser algodão.',
					ru: 'Такая обработка может повысить прочность волокна, улучшить восприятие красителей и придать нити характерный мягкий блеск. При этом материал остаётся хлопком.',
					uk: "Така обробка може підвищити міцність волокна, поліпшити сприйняття барвників і надати нитці характерний м'який блиск. При цьому матеріал залишається бавовною."
				}
			},
			{
				type: 'img',
				src: '/images/journal/mercerized-cotton-crochet/01-limol-yarn-label.webp',
				width: 1152,
				height: 1536,
				alt: {
					en: 'Limol yarn label',
					pt: 'Etiqueta do fio Limol',
					ru: 'Этикетка пряжи Limol',
					uk: 'Етикетка пряжі Limol'
				},
				caption: {
					en: 'The label of the Portuguese Limol yarn: 100% mercerised cotton, 50 g / 334 m.',
					pt: 'A etiqueta do fio português Limol: 100% algodão mercerizado, 50 g / 334 m.',
					ru: 'Этикетка португальской пряжи Limol: 100% мерсеризованный хлопок, 50 г / 334 м.',
					uk: 'Етикетка португальської пряжі Limol: 100% мерсеризована бавовна, 50 г / 334 м.'
				}
			},
			{
				type: 'h2',
				text: {
					en: 'How is it different from ordinary cotton?',
					pt: 'Em que se diferencia do algodão comum?',
					ru: 'Чем он отличается от обычного хлопка?',
					uk: 'Чим він відрізняється від звичайної бавовни?'
				}
			},
			{
				type: 'p',
				text: {
					en: 'An ordinary cotton thread often looks matte, while a mercerised one is smoother and slightly silky. It beautifully highlights the small details of crochet: arches, petals, round motifs and lace edging.',
					pt: 'Um fio de algodão comum muitas vezes parece fosco, enquanto o mercerizado é mais liso e levemente sedoso. Realça com beleza os pequenos detalhes do croché: arcos, pétalas, motivos redondos e bordas rendadas.',
					ru: 'Обычная хлопковая нить часто выглядит матовой, а мерсеризованная - более гладкой и слегка шелковистой. Она особенно красиво подчёркивает мелкие детали вязания: арочки, лепестки, круглые мотивы и кружевную кайму.',
					uk: "Звичайна бавовняна нитка часто виглядає матовою, а мерсеризована - більш гладкою і трохи шовковистою. Вона особливо гарно підкреслює дрібні деталі в'язання: арочки, пелюстки, круглі мотиви і мереживну облямівку."
				}
			},
			{
				type: 'p',
				text: {
					en: 'But the properties of the finished piece depend not only on mercerisation: the thickness of the yarn, its twist, the chosen pattern and the knitting tension all matter.',
					pt: 'Mas as propriedades da peça acabada dependem não só da mercerização: importam a espessura do fio, a sua torção, o padrão escolhido e a tensão do trabalho.',
					ru: 'Но свойства готовой вещи зависят не только от мерсеризации: важны толщина пряжи, её крутка, выбранный узор и плотность вязания.',
					uk: "Але властивості готової речі залежать не тільки від мерсеризації: важливі товщина пряжі, її скрутка, обраний візерунок і щільність в'язання."
				}
			},
			{
				type: 'h2',
				text: {
					en: 'What can you crochet with it?',
					pt: 'O que se pode crochear com ele?',
					ru: 'Какие изделия можно связать крючком?',
					uk: "Які вироби можна зв'язати гачком?"
				}
			},
			{
				type: 'p',
				text: {
					en: 'Mercerised cotton makes lovely openwork tops and blouses, skirts, light dresses, little bags, collars, doilies and other decorative pieces. For clothing I try to choose a soft, pliable fabric, while for a small bag I sometimes pick a denser crochet so it holds its shape better.',
					pt: 'Com algodão mercerizado fazem-se tops e blusas rendados, saias, vestidos leves, bolsinhas, colarinhos, naperons e outras peças decorativas. Para roupa procuro escolher um tecido macio e maleável, enquanto para uma bolsa pequena às vezes opto por um croché mais denso, para que conserve melhor a forma.',
					ru: 'Из мерсеризованного хлопка получаются ажурные кофточки и топы, юбки, лёгкие платья, сумочки, воротнички, салфетки и другие декоративные вещи. Для одежды я стараюсь подобрать мягкое, пластичное полотно, а для сумочки иногда выбираю более плотное вязание, чтобы она лучше держала форму.',
					uk: "З мерсеризованої бавовни виходять ажурні кофточки і топи, спідниці, легкі сукні, сумочки, коміри, серветки та інші декоративні речі. Для одягу я намагаюся підібрати м'яке, пластичне полотно, а для сумочки іноді обираю щільніше в'язання, щоб вона краще тримала форму."
				}
			},
			{
				type: 'h2',
				text: {
					en: 'My experience: a summer set',
					pt: 'A minha experiência: um conjunto de verão',
					ru: 'Мой опыт: летний комплект',
					uk: 'Мій досвід: літній комплект'
				}
			},
			{
				type: 'p',
				text: {
					en: 'For a white openwork blouse and skirt I used the Portuguese Limol yarn, 100% mercerised cotton. The label I kept says: PT 12 / ES 8, colour 66, 50 g and 334 m of yarn.',
					pt: 'Para uma blusa branca rendada e uma saia usei o fio português Limol, 100% algodão mercerizado. A etiqueta que guardei indica: PT 12 / ES 8, cor 66, 50 g e 334 m de fio.',
					ru: 'Для белой ажурной кофточки и юбки я использовала португальскую пряжу Limol из 100% мерсеризованного хлопка. На сохранившейся этикетке указано: PT 12 / ES 8, цвет 66, 50 г и 334 м нити.',
					uk: 'Для білої ажурної кофточки і спідниці я використала португальську пряжу Limol зі 100% мерсеризованої бавовни. На збереженій етикетці вказано: PT 12 / ES 8, колір 66, 50 г і 334 м нитки.'
				}
			},
			{
				type: 'p',
				text: {
					en: 'The blouse is crocheted from round openwork motifs, and the skirt is decorated with a lace pattern with a wavy edge. A small crocheted bag completed the summer look. I love that the pieces go together, even though each has its own pattern.',
					pt: 'A blusa é feita de motivos rendados redondos, e a saia é decorada com um padrão de renda com barra ondulada. Uma pequena bolsa em croché completou o look de verão. Gosto do facto de as peças combinarem entre si, embora cada uma tenha o seu próprio desenho.',
					ru: 'Кофточка связана из круглых ажурных мотивов, а юбку украшает кружевной узор с волнистым краем. Небольшая вязаная сумочка из мерсеризованного хлопка дополнила летний образ. Мне нравится, что вещи сочетаются между собой, хотя у каждой - собственный рисунок.',
					uk: "Кофточка зв'язана з круглих ажурних мотивів, а спідницю прикрашає мереживний візерунок із хвильлястим краєм. Невелика в'язана сумочка з мерсеризованої бавовни доповнила літній образ. Мені подобається, що речі поєднуються між собою, хоча в кожної - власний малюнок."
				}
			},
			{
				type: 'p',
				text: {
					en: 'When you look at the finished set, it is hard to believe it all began with an ordinary thread and a few first little loops.',
					pt: 'Quando olhamos para o conjunto acabado, é difícil acreditar que tudo começou com um fio comum e as primeiras argolinhas.',
					ru: 'Когда смотришь на готовый комплект, трудно поверить, что всё начиналось с обычной нити и нескольких первых петелек.',
					uk: 'Коли дивишся на готовий комплект, важко повірити, що все починалося зі звичайної нитки і кількох перших петельок.'
				}
			},
			{
				type: 'img',
				src: '/images/journal/mercerized-cotton-crochet/02-summer-outfit.webp',
				linkPath: '/products/crochet-cotton-skirt-and-bag-set/',
				width: 1152,
				height: 1536,
				alt: {
					en: 'Summer set by Larise: openwork blouse, skirt and bag',
					pt: 'Conjunto de verão de Larise: blusa rendada, saia e bolsa',
					ru: 'Летний комплект Larise: ажурная кофточка, юбка и сумочка',
					uk: 'Літній комплект Larise: ажурна кофточка, спідниця і сумочка'
				},
				caption: {
					en: 'My handmade summer set: an openwork blouse, skirt and bag crocheted from mercerised cotton. Photo from the Larise archive.',
					pt: 'O meu conjunto de verão feito à mão: blusa rendada, saia e bolsa em croché de algodão mercerizado. Fotografia do arquivo Larise.',
					ru: 'Мой летний комплект ручной работы: ажурная кофточка, юбка и сумочка, связанные крючком из мерсеризованного хлопка. Фото из архива Larise.',
					uk: "Мій літній комплект ручної роботи: ажурна кофточка, спідниця і сумочка, зв'язані гачком з мерсеризованої бавовни. Фото з архіву Larise."
				}
			},
			{
				type: 'link',
				path: '/products/crochet-cotton-skirt-and-bag-set/',
				text: {
					en: 'View the summer set in the catalogue →',
					pt: 'Ver o conjunto de verão no catálogo →',
					ru: 'Посмотреть летний комплект в галерее →',
					uk: 'Переглянути літній комплект у каталозі →'
				}
			},
			{
				type: 'h2',
				text: {
					en: 'How to choose a hook and check your tension',
					pt: 'Como escolher o crochê e verificar a tensão',
					ru: 'Как выбрать крючок и проверить плотность?',
					uk: 'Як вибрати гачок і перевірити щільність?'
				}
			},
			{
				type: 'p',
				text: {
					en: 'The hook size affects the character of the fabric. One that is too small can make the crochet tight and stiff, and one that is too large - loose. So before a big project I advise crocheting a sample with your chosen pattern, washing and drying it the way you plan to care for the finished piece, and then checking the measurements.',
					pt: 'O tamanho do crochê afecta o carácter do tecido. Um demasiado pequeno pode tornar o trabalho apertado e rígido, e um demasiado grande - frouxo. Por isso, antes de um trabalho grande aconselho a fazer uma amostra com o padrão escolhido, lavá-la e secá-la da forma como planeia cuidar da peça acabada e depois verificar as medidas.',
					ru: 'Размер крючка влияет на характер полотна. Слишком маленький может сделать вязание тугим и жёстким, а слишком большой - рыхлым. Поэтому перед большой работой я советую связать образец выбранным узором, постирать и высушить его так, как планируется ухаживать за готовой вещью, а затем проверить размеры.',
					uk: "Розмір гачка впливає на характер полотна. Занадто маленький може зробити в'язання тугою і жорсткою, а занадто великий - пухкою. Тому перед великою роботою я раджу зв'язати зразок обраним візерунком, випрати і висушити його так, як плануєте доглядати за готовою річчю, а потім перевірити розміри."
				}
			},
			{
				type: 'p',
				text: {
					en: 'This is especially important for blouses and skirts: the fit depends on the tension. I will tell you more about this in a separate article about crochet tension.',
					pt: 'Isto é especialmente importante para blusas e saias: o caimento depende da tensão. Contarei mais sobre isto num artigo separado sobre a tensão do croché.',
					ru: 'Особенно это важно для кофточек и юбок: от плотности зависит посадка изделия. Подробнее об этом я расскажу в отдельной статье о плотности вязания крючком.',
					uk: "Особливо це важливо для кофточок і спідниць: від щільності залежить посадка виробу. Детальніше про це я розповім в окремій статті про щільність в'язання гачком."
				}
			},
			{
				type: 'h2',
				text: {
					en: 'Caring for the pieces',
					pt: 'Os cuidados com as peças',
					ru: 'Уход за изделиями',
					uk: 'Догляд за виробами'
				}
			},
			{
				type: 'p',
				text: {
					en: 'Always check the label of your particular yarn. For delicate openwork pieces I prefer gentle washing, without strong rubbing or wringing. After washing I smooth the fabric out and dry it flat, to preserve the shape of the pattern.',
					pt: 'Consulte sempre a etiqueta do seu fio em particular. Para peças rendadas delicadas prefiro uma lavagem suave, sem esfregar nem torcer com força. Depois de lavar, aliso o tecido e seco-o estendido, para preservar a forma do padrão.',
					ru: 'Всегда стоит сверяться с этикеткой конкретной пряжи. Для тонких ажурных изделий я предпочитаю бережную стирку, без сильного трения и выкручивания. После стирки расправляю полотно и сушу в разложенном виде, чтобы сохранить форму узора.',
					uk: 'Завжди варто звірятися з етикеткою конкретної пряжі. Для тонких ажурних виробів я надаю перевагу делікатному пранню, без сильного тертя і викручування. Після прання розправляю полотно і сушу в розкладеному вигляді, щоб зберегти форму візерунка.'
				}
			},
			{
				type: 'p',
				text: {
					en: 'The Limol label I kept says washing at up to 40 °C. However, a finished piece with decorative details may need more delicate care.',
					pt: 'A etiqueta do Limol que guardei indica lavagem até 40 °C. No entanto, uma peça acabada com detalhes decorativos pode exigir cuidados mais delicados.',
					ru: 'На этикетке Limol, которую я сохранила, указана стирка при температуре до 40 °C. Однако для готовой вещи с декоративными деталями может потребоваться более деликатный уход.',
					uk: 'На етикетці Limol, яку я зберегла, вказано прання при температурі до 40 °C. Однак для готової речі з декоративними деталями може знадобитися делікатніший догляд.'
				}
			},
			{
				type: 'h2',
				text: {
					en: 'Instead of a conclusion',
					pt: 'Em vez de conclusão',
					ru: 'Вместо заключения',
					uk: 'Замість висновку'
				}
			},
			{
				type: 'p',
				text: {
					en: 'For me, crochet is a way to try new patterns and create pieces with their own character. Mercerised cotton helps the beauty of an openwork pattern unfold, and every finished piece reminds me how much joy an ordinary thread can bring.',
					pt: 'Para mim, o croché é uma forma de experimentar novos padrões e criar peças com carácter próprio. O algodão mercerizado ajuda a revelar a beleza do desenho rendado, e cada peça acabada recorda-me quanta alegria pode trazer um fio comum.',
					ru: 'Для меня вязание крючком - возможность пробовать новые узоры и создавать вещи со своим характером. Мерсеризованный хлопок помогает раскрыть красоту ажурного рисунка, а каждая готовая работа напоминает, сколько радости может принести обычная нить.',
					uk: "Для мене в'язання гачком - можливість пробувати нові візерунки і створювати речі зі своїм характером. Мерсеризована бавовна допомагає розкрити красу ажурного малюнка, а кожна готова робота нагадує, скільки радості може принести звичайна нитка."
				}
			},
			{
				type: 'p',
				text: {
					en: 'Thank you for stopping by my Larise workshop! With warmth, Larisa',
					pt: 'Obrigada por passar pelo meu ateliê Larise! Com carinho, Larisa',
					ru: 'Спасибо, что заглянули в мою творческую мастерскую Larise! С теплом, Лариса',
					uk: 'Дякую, що заглянули в мою творчу майстерню Larise! З теплом, Лариса'
				}
			}
		]
	},
	{
		slug: 'two-princesses-bracelets',
		tagKey: 'journal_tagWorkshop',
		date: '2026-11-13',
		readMinutes: 3,
		title: {
			en: 'Two friends, two Princesses',
			pt: 'Duas amigas, duas Princesas',
			ru: 'Две подружки - две Принцессы',
			uk: 'Дві подружки - дві Принцеси'
		},
		excerpt: {
			en: 'A small story about two bracelets made with love - one bold and fiery, the other soft and romantic.',
			pt: 'Uma pequena história sobre duas pulseiras feitas com amor - uma vibrante e intensa, a outra suave e romântica.',
			ru: 'Маленькая история о двух браслетах, созданных с любовью, - один яркий и страстный, другой нежный и романтичный.',
			uk: "Маленька історія про два браслети, створені з любов'ю, - один яскравий і пристрасний, інший ніжний і романтичний."
		},
		body: [
			{
				type: 'img',
				src: '/images/journal/two-princesses-bracelets/01-together.webp',
				width: 1280,
				height: 853,
				alt: {
					en: 'Red and white beaded "Princess" bracelets lying together among lace and flowers',
					pt: 'Pulseiras "Princesa" vermelha e branca em contas, lado a lado entre renda e flores',
					ru: 'Красный и белый браслеты «Принцесса» лежат рядом среди кружева и цветов',
					uk: 'Червоний і білий браслети «Принцеса» лежать поруч серед мережива і квітів'
				}
			},
			{
				type: 'p',
				text: {
					en: "They say real friends don't have to be alike. One can be bright, bold and full of temperament, the other gentle, calm and romantic.",
					pt: 'Diz-se que as verdadeiras amigas não precisam de ser parecidas. Uma pode ser vibrante, ousada e cheia de temperamento, a outra suave, calma e romântica.',
					ru: 'Говорят, что настоящие подружки совсем не обязательно должны быть похожими друг на друга. Одна может быть яркой, смелой и темпераментной, а другая - нежной, спокойной и романтичной.',
					uk: "Кажуть, що справжні подружки зовсім не обов'язково повинні бути схожими одна на одну. Одна може бути яскравою, сміливою і темпераментною, а інша - ніжною, спокійною і романтичною."
				}
			},
			{
				type: 'p',
				text: {
					en: 'That is how my two little Princesses came to be - two bracelets, similar in shape, but completely different in character.',
					pt: 'Foi assim que nasceram as minhas duas pequenas Princesas - duas pulseiras, parecidas na forma, mas completamente diferentes no carácter.',
					ru: 'Так появились две мои маленькие Принцессы - два браслета, похожих по форме, но совершенно разных по характеру.',
					uk: "Так з'явилися дві мої маленькі Принцеси - два браслети, схожі за формою, але зовсім різні за характером."
				}
			},
			{
				type: 'h2',
				text: {
					en: 'Red Princess',
					pt: 'Princesa Vermelha',
					ru: 'Красная Принцесса',
					uk: 'Червона Принцеса'
				}
			},
			{
				type: 'p',
				text: {
					en: "She's like a little celebration! Bright red beads, surrounded by sparkling seed beads, catch the light and draw the eye.",
					pt: 'Ela é como uma pequena festa! Contas vermelhas intensas, rodeadas por missangas brilhantes, reflectem a luz e atraem o olhar.',
					ru: 'Она словно маленький праздник! Яркие красные бусины, окружённые сверкающим бисером, переливаются на свету и притягивают взгляд.',
					uk: 'Вона наче маленьке свято! Яскраві червоні намистини, оточені блискучим бісером, вигравають на світлі й притягують погляд.'
				}
			},
			{
				type: 'p',
				text: {
					en: "There's a bit of passion in her, a bit of playfulness, and a lot of feminine charm.",
					pt: 'Nela há um pouco de paixão, um pouco de charme e muito encanto feminino.',
					ru: 'В ней есть немного страсти, немного кокетства и много женского очарования.',
					uk: 'У ній є трохи пристрасті, трохи кокетства і багато жіночого шарму.'
				}
			},
			{
				type: 'p',
				text: {
					en: 'The Red Princess loves to be the centre of attention. She dresses up a festive outfit beautifully, but is just as happy adding a bright accent to an ordinary day.',
					pt: 'A Princesa Vermelha adora ser o centro das atenções. Combina lindamente com um look de festa, mas também fica feliz por dar um toque vibrante a um dia comum.',
					ru: 'Красная Принцесса любит быть в центре внимания. Она прекрасно дополнит праздничный наряд, но с таким же удовольствием добавит яркий акцент в обычный день.',
					uk: 'Червона Принцеса любить бути в центрі уваги. Вона чудово доповнить святковий образ, але з такою ж радістю додасть яскравий акцент у звичайний день.'
				}
			},
			{
				type: 'p',
				text: {
					en: "This bracelet is for a woman who isn't afraid to be noticed and loves beautiful detail.",
					pt: 'Esta pulseira é para uma mulher que não tem medo de ser notada e adora pormenores bonitos.',
					ru: 'Это браслет для женщины, которая не боится быть заметной и любит красивые детали.',
					uk: 'Це браслет для жінки, яка не боїться бути помітною і любить красиві деталі.'
				}
			},
			{
				type: 'img',
				src: '/images/journal/two-princesses-bracelets/02-red-princess.webp',
				linkPath: '/products/red-princess-beaded-bracelet/',
				width: 1280,
				height: 853,
				alt: {
					en: 'Red bead and seed-bead "Princess" bracelet among lace and flowers',
					pt: 'Pulseira "Princesa" de contas e missangas vermelhas entre renda e flores',
					ru: 'Браслет из красных бусин и бисера «Принцесса» среди кружева и цветов',
					uk: 'Браслет з червоних намистин і бісеру «Принцеса» серед мережива і квітів'
				}
			},
			{
				type: 'link',
				path: '/products/red-princess-beaded-bracelet/',
				text: {
					en: 'View the Red Princess bracelet (SKU: AAA000047) →',
					pt: 'Ver a pulseira Princesa Vermelha (Referência: AAA000047) →',
					ru: 'Посмотреть браслет «Красная Принцесса» (Артикул: AAA000047) →',
					uk: 'Переглянути браслет «Червона Принцеса» (Артикул: AAA000047) →'
				}
			},
			{
				type: 'h2',
				text: {
					en: 'White Princess',
					pt: 'Princesa Branca',
					ru: 'Белая Принцесса',
					uk: 'Біла Принцеса'
				}
			},
			{
				type: 'p',
				text: {
					en: 'Her friend is quite different. Snow-white beads, silvery seed beads, a soft pearly glow...',
					pt: 'A sua amiga é bem diferente. Contas brancas como a neve, missangas prateadas, um brilho suave de pérola...',
					ru: 'А вот её подружка совсем другая. Белоснежные бусинки, серебристый бисер, мягкое жемчужное сияние...',
					uk: "А от її подружка зовсім інша. Білосніжні намистинки, срібний бісер, м'яке перлинне сяйво..."
				}
			},
			{
				type: 'p',
				text: {
					en: 'She brings to mind delicate lace, morning dew and the first flowers of spring.',
					pt: 'Faz lembrar uma renda delicada, o orvalho da manhã e as primeiras flores da primavera.',
					ru: 'Она напоминает нежное кружево, утреннюю росу и первые весенние цветы.',
					uk: 'Вона нагадує ніжне мереживо, ранкову росу та перші весняні квіти.'
				}
			},
			{
				type: 'p',
				text: {
					en: "There's nothing bold about her. Her beauty is in lightness, harmony and grace.",
					pt: 'Nela não há nada de ousado. A sua beleza está na leveza, na harmonia e na elegância.',
					ru: 'В ней нет ничего вызывающего. Её красота - в лёгкости, гармонии и изяществе.',
					uk: 'У ній немає нічого зухвалого. Її краса - у легкості, гармонії та витонченості.'
				}
			},
			{
				type: 'p',
				text: {
					en: 'The White Princess suits a romantic dress or a festive look perfectly, or she can simply be a gentle everyday adornment.',
					pt: 'A Princesa Branca combina perfeitamente com um vestido romântico ou um look de festa, ou pode simplesmente ser um adorno suave do dia a dia.',
					ru: 'Белая Принцесса прекрасно подойдёт к романтичному платью, праздничному образу или просто станет нежным украшением на каждый день.',
					uk: 'Біла Принцеса чудово пасує до романтичної сукні, святкового образу або просто стане ніжною прикрасою на щодень.'
				}
			},
			{
				type: 'img',
				src: '/images/journal/two-princesses-bracelets/03-white-princess.webp',
				linkPath: '/products/white-silver-princess-beaded-bracelet/',
				width: 1086,
				height: 1448,
				alt: {
					en: '"Princess" white and silver beaded bracelet on a soft fabric background',
					pt: 'Pulseira "Princesa" em contas brancas e prateadas sobre um fundo de tecido suave',
					ru: 'Браслет из белого и серебристого бисера «Принцесса» на фоне мягкой ткани',
					uk: "Браслет «Принцеса» з білого та срібного бісеру на фоні м'якої тканини"
				}
			},
			{
				type: 'link',
				path: '/products/white-silver-princess-beaded-bracelet/',
				text: {
					en: 'View the White Princess bracelet (SKU: AAA000011) →',
					pt: 'Ver a pulseira Princesa Branca (Referência: AAA000011) →',
					ru: 'Посмотреть браслет «Белая Принцесса» (Артикул: AAA000011) →',
					uk: 'Переглянути браслет «Біла Принцеса» (Артикул: AAA000011) →'
				}
			},
			{
				type: 'h2',
				text: {
					en: 'Two different stories, one inspiration',
					pt: 'Duas histórias diferentes, uma inspiração',
					ru: 'Две разные истории - одно вдохновение',
					uk: 'Дві різні історії - одне натхнення'
				}
			},
			{
				type: 'p',
				text: {
					en: 'I made both bracelets by hand, bead by bead, weaving them into an openwork pattern.',
					pt: 'Fiz as duas pulseiras à mão, conta a conta, tecendo-as num padrão rendado.',
					ru: 'Оба браслета я создала вручную, бусинка за бусинкой, соединяя их в ажурное плетение.',
					uk: "Обидва браслети я створила вручну, намистинка за намистинкою, з'єднуючи їх в ажурне плетіння."
				}
			},
			{
				type: 'p',
				text: {
					en: 'For the weave I used small seed beads and decorative beads, carefully matching colours and shades.',
					pt: 'Para o tecido utilizei missangas pequenas e contas decorativas, combinando cuidadosamente cores e tons.',
					ru: 'В работе использовала мелкий бисер и декоративные бусины, подбирая сочетания цветов и оттенков.',
					uk: 'У роботі використала дрібний бісер і декоративні намистини, підбираючи поєднання кольорів і відтінків.'
				}
			},
			{
				type: 'p',
				text: {
					en: 'Each Princess has a small metal chain extender, so the bracelet length can be adjusted. I wanted each piece to be beautiful and comfortable to wear.',
					pt: 'Cada Princesa tem um pequeno extensor de corrente metálica, para que o comprimento da pulseira possa ser ajustado. Queria que cada peça fosse bonita e confortável de usar.',
					ru: 'У каждой Принцессы есть маленькая металлическая цепочка, благодаря которой можно регулировать длину браслета. Мне хотелось, чтобы украшения были не только красивыми, но и удобными.',
					uk: 'У кожної Принцеси є маленький металевий ланцюжок, завдяки якому можна регулювати довжину браслета. Мені хотілося, щоб прикраси були не лише красивими, а й зручними.'
				}
			},
			{
				type: 'p',
				text: {
					en: 'And although these two friends look so different, they share one thing in common - each was made with love for handmade craft.',
					pt: 'E embora estas duas amigas sejam tão diferentes, têm uma coisa em comum - cada uma foi feita com amor pelo artesanato.',
					ru: 'И хотя эти две подружки так не похожи друг на друга, у них есть одна общая черта - каждая создана с любовью к рукоделию.',
					uk: "І хоча ці дві подружки такі несхожі одна на одну, у них є одна спільна риса - кожна створена з любов'ю до рукоділля."
				}
			},
			{
				type: 'h2',
				text: {
					en: 'Which Princess is closer to you?',
					pt: 'Qual Princesa combina mais consigo?',
					ru: 'А какая Принцесса ближе вам?',
					uk: 'А яка Принцеса ближча вам?'
				}
			},
			{
				type: 'p',
				text: {
					en: "Red - bright, confident, full of temperament? Or white - gentle, romantic, dreamy? Or maybe it all depends on the mood. Sometimes we want to stand out, and sometimes just to be soft and a little mysterious. And that's wonderful.",
					pt: 'Vermelha - vibrante, confiante, cheia de temperamento? Ou branca - suave, romântica, sonhadora? Ou talvez tudo dependa do estado de espírito. Às vezes queremos destacar-nos, e às vezes apenas ser suaves e um pouco misteriosas. E isso é maravilhoso.',
					ru: 'Красная - яркая, уверенная, темпераментная? Или белая - нежная, романтичная, мечтательная? А может быть, всё зависит от настроения. Ведь иногда нам хочется быть заметными, а иногда - просто нежными и загадочными. И это прекрасно.',
					uk: 'Червона - яскрава, впевнена, темпераментна? Чи біла - ніжна, романтична, мрійлива? А може, усе залежить від настрою. Адже іноді нам хочеться бути помітними, а іноді - просто ніжними і загадковими. І це прекрасно.'
				}
			},
			{
				type: 'img',
				src: '/images/journal/two-princesses-bracelets/04-together-again.webp',
				width: 1280,
				height: 853,
				alt: {
					en: 'Red and white "Princess" bracelets together again, side by side',
					pt: 'Pulseiras "Princesa" vermelha e branca novamente juntas, lado a lado',
					ru: 'Красный и белый браслеты «Принцесса» снова вместе, рядом друг с другом',
					uk: 'Червоний і білий браслети «Принцеса» знову разом, поруч одне з одним'
				}
			},
			{
				type: 'h2',
				text: {
					en: 'With love, Larise Art',
					pt: 'Com amor, Larise Art',
					ru: 'С любовью, Larise Art',
					uk: "З любов'ю, Larise Art"
				}
			},
			{
				type: 'p',
				text: {
					en: "Every piece in my small workshop is born from inspiration, imagination and the wish to create beauty with my own hands. I don't try to make things identical. I like it when each piece gets its own character, its own mood, its own little story.",
					pt: 'Cada peça no meu pequeno ateliê nasce da inspiração, da imaginação e da vontade de criar beleza com as próprias mãos. Não procuro fazer peças idênticas. Gosto que cada peça tenha o seu próprio carácter, o seu próprio humor, a sua própria pequena história.',
					ru: 'Каждое украшение в моей маленькой творческой мастерской рождается из вдохновения, фантазии и желания создавать красоту своими руками. Я не стремлюсь делать совершенно одинаковые вещи. Мне нравится, когда у каждого изделия появляется свой характер, своё настроение и своя маленькая история.',
					uk: 'Кожна прикраса в моїй маленькій творчій майстерні народжується з натхнення, фантазії та бажання створювати красу власними руками. Я не прагну робити абсолютно однакові речі. Мені подобається, коли кожен виріб має свій характер, свій настрій і свою маленьку історію.'
				}
			},
			{
				type: 'p',
				text: {
					en: 'And who knows - maybe soon these two Princesses will have new friends, in blue, pink, gold or other beautiful shades. A sequel is sure to come! ❤️',
					pt: 'E quem sabe - talvez em breve estas duas Princesas tenham novas amigas, em azul, rosa, dourado ou outros tons bonitos. A continuação está garantida! ❤️',
					ru: 'Возможно, совсем скоро у этих двух Принцесс появятся новые подружки - в голубом, розовом, золотистом или других красивых оттенках. Продолжение обязательно будет! ❤️',
					uk: "Можливо, зовсім скоро в цих двох Принцес з'являться нові подружки - у блакитному, рожевому, золотистому чи інших гарних відтінках. Продовження обов'язково буде! ❤️"
				}
			},
			{
				type: 'link',
				path: '/products/?category=bracelets',
				text: {
					en: 'View the bracelets in the catalogue →',
					pt: 'Ver as pulseiras no catálogo →',
					ru: 'Посмотреть браслеты в галерее →',
					uk: 'Переглянути браслети в каталозі →'
				}
			}
		]
	},
	{
		slug: 'brown-lace-crochet-bag',
		tagKey: 'journal_tagWorkshop',
		date: '2026-09-24',
		readMinutes: 4,
		title: {
			en: 'A small bag: a new idea, a new experience',
			pt: 'Uma bolsa pequena: uma ideia nova, uma experiência nova',
			ru: 'Маленькая сумочка - новая идея и новый опыт',
			uk: 'Маленька сумочка: нова ідея, новий досвід'
		},
		excerpt: {
			en: 'Yarn, a lace pattern, a lining, and a gold chain with heart-shaped clasps - how one idea became a new little bag.',
			pt: 'Fio, um padrão rendado, forro e uma corrente dourada com fechos em coração - como uma ideia se tornou numa nova bolsa pequena.',
			ru: 'Нитки, ажурный узор, подкладка и золотистая цепочка с карабинами-сердечками - как из одной идеи получилась новая маленькая сумочка.',
			uk: 'Нитки, ажурний візерунок, підкладка і золотистий ланцюжок із карабінами-сердечками - як з однієї ідеї вийшла нова маленька сумочка.'
		},
		body: [
			{
				type: 'p',
				text: {
					en: "I've already crocheted several bags, and each one turned out completely different - in style, colour and size.",
					pt: 'Já fiz várias bolsas em croché, e cada uma ficou completamente diferente - no estilo, na cor e no tamanho.',
					ru: 'Я уже связала несколько сумочек крючком, и каждая из них получилась совершенно особенной - разной по стилю, цвету и размеру.',
					uk: "Я вже пов'язала кілька сумочок гачком, і кожна з них вийшла зовсім особливою - різною за стилем, кольором і розміром."
				}
			},
			{
				type: 'p',
				text: {
					en: "But I wanted to try something new again - something I hadn't made before. This time the idea was a **small, light bag that doesn't weigh you down**, just big enough for a phone, a few notes or cards.",
					pt: 'Mas voltei a querer experimentar algo novo - algo que ainda não tinha feito. Desta vez surgiu a ideia de fazer uma **bolsa pequena e leve, que não pesa**, com espaço suficiente para um telemóvel, umas notas ou cartões.',
					ru: 'Но мне снова захотелось попробовать что-нибудь новое - такое, чего я раньше ещё не делала. На этот раз появилась идея связать **маленькую, лёгкую и негромоздкую сумочку**, в которую можно положить телефон, несколько купюр или карточек.',
					uk: "Але мені знову захотілося спробувати щось нове - те, чого я раніше ще не робила. Цього разу з'явилася ідея зв'язати **маленьку, легку і негучну сумочку**, в яку можна покласти телефон, кілька купюр або карток."
				}
			},
			{
				type: 'p',
				text: {
					en: 'I found an interesting pattern - and decided to give it a try.',
					pt: 'Encontrei um padrão interessante - e decidi experimentar.',
					ru: 'Нашла интересную схему - и решила попробовать.',
					uk: 'Знайшла цікаву схему - і вирішила спробувати.'
				}
			},
			{
				type: 'h2',
				text: {
					en: 'Choosing the yarn',
					pt: 'A escolha do fio',
					ru: 'Выбор ниток',
					uk: 'Вибір ниток'
				}
			},
			{
				type: 'p',
				text: {
					en: 'For this bag I chose **Puppets Eldorado - 100% mercerised cotton** in a beautiful dark brown shade.',
					pt: 'Para esta bolsa escolhi **Puppets Eldorado - 100% algodão mercerizado**, num bonito tom castanho-escuro.',
					ru: 'Для сумочки я выбрала **Puppets Eldorado - 100% мерсеризованный хлопок** красивого тёмно-коричневого оттенка.',
					uk: 'Для сумочки я обрала **Puppets Eldorado - 100% мерсеризовану бавовну** гарного темно-коричневого відтінку.'
				}
			},
			{
				type: 'p',
				text: {
					en: 'I crocheted with a **1.5 mm hook**, and the whole bag took about **50 g of yarn**.',
					pt: 'Trabalhei com uma agulha **n.º 1,5**, e a bolsa toda levou cerca de **50 g de fio**.',
					ru: 'Вязала крючком **№ 1,5**, а на всю сумочку ушло примерно **50 г ниток**.',
					uk: "В'язала гачком **№ 1,5**, а на всю сумочку пішло приблизно **50 г ниток**."
				}
			},
			{
				type: 'p',
				text: {
					en: 'The thread is thin and pleasant to work with, and the lace pattern comes out neat and expressive.',
					pt: 'O fio é fino e agradável de trabalhar, e o padrão rendado fica bem definido e expressivo.',
					ru: 'Нить тонкая и приятная в работе, а ажурный узор из неё получается аккуратным и выразительным.',
					uk: 'Нитка тонка і приємна в роботі, а ажурний візерунок із неї виходить акуратним і виразним.'
				}
			},
			{
				type: 'img',
				src: '/images/journal/brown-lace-crochet-bag/01-yarn-front.webp',
				width: 1280,
				height: 1229,
				alt: {
					en: 'Puppets Eldorado yarn',
					pt: 'Fio Puppets Eldorado',
					ru: 'Нитки Puppets Eldorado',
					uk: 'Нитки Puppets Eldorado'
				}
			},
			{
				type: 'img',
				src: '/images/journal/brown-lace-crochet-bag/02-yarn-details.webp',
				width: 1280,
				height: 1229,
				alt: {
					en: 'Yarn label details',
					pt: 'Detalhes da etiqueta do fio',
					ru: 'Информация на этикетке ниток',
					uk: 'Інформація на етикетці ниток'
				}
			},
			{
				type: 'h2',
				text: {
					en: 'The crochet process',
					pt: 'O processo de croché',
					ru: 'Процесс вязания',
					uk: "Процес в'язання"
				}
			},
			{
				type: 'p',
				text: {
					en: "The bag came together quite easily and quickly. Though the pattern itself needs attention - get distracted for a moment and it's easy to miss a stitch.",
					pt: 'A bolsa foi feita com relativa facilidade e rapidez. Mas o padrão exige atenção: basta distrair-se um pouco para saltar um ponto.',
					ru: 'Вязалась сумочка довольно легко и быстро. Правда, сам узор требует внимательности: стоит немного отвлечься - и можно пропустить нужную петлю.',
					uk: "В'язалася сумочка досить легко і швидко. Правда, сам візерунок вимагає уважності: варто трохи відволіктися - і можна пропустити потрібну петлю."
				}
			},
			{
				type: 'p',
				text: {
					en: 'But watching a pattern, and then the shape of the future bag, slowly appear out of plain thread was fascinating.',
					pt: 'Mas foi fascinante ver o padrão, e depois a forma da futura bolsa, a surgir aos poucos a partir do fio simples.',
					ru: 'Но наблюдать, как из обычной нити постепенно появляется узор, а затем и сама форма будущей сумочки, было очень интересно.',
					uk: "Але спостерігати, як зі звичайної нитки поступово з'являється візерунок, а потім і сама форма майбутньої сумочки, було дуже цікаво."
				}
			},
			{
				type: 'img',
				src: '/images/journal/brown-lace-crochet-bag/03-crochet-process.webp',
				width: 1536,
				height: 1489,
				alt: {
					en: 'The bag mid-crochet',
					pt: 'A bolsa a meio do croché',
					ru: 'Сумочка в процессе вязания',
					uk: "Сумочка в процесі в'язання"
				},
				caption: {
					en: 'The bag mid-work - the lace pattern is gradually taking shape.',
					pt: 'A bolsa a meio do trabalho - o padrão rendado vai ganhando forma pouco a pouco.',
					ru: 'Сумочка в процессе работы - постепенно ажурный узор начинает приобретать форму.',
					uk: 'Сумочка в процесі роботи - поступово ажурний візерунок починає набувати форми.'
				}
			},
			{
				type: 'h2',
				text: {
					en: 'The lining',
					pt: 'O forro',
					ru: 'Подкладка',
					uk: 'Підкладка'
				}
			},
			{
				type: 'p',
				text: {
					en: 'Since the pattern turned out quite open, with fairly large holes, I decided the inside definitely needed a **thin lining**.',
					pt: 'Como o padrão ficou bastante aberto, com furos relativamente grandes, decidi que precisava mesmo de um **forro fino** por dentro.',
					ru: 'Поскольку узор получился ажурным, с довольно большими отверстиями, я решила обязательно сделать внутри **тонкую подкладку**.',
					uk: "Оскільки візерунок вийшов ажурним, з доволі великими отворами, я вирішила обов'язково зробити всередині **тонку підкладку**."
				}
			},
			{
				type: 'p',
				text: {
					en: 'At first I thought of using a dark fabric, brown for example. But it turned out that on a dark background, the pretty crochet pattern almost disappears.',
					pt: 'No início pensei em usar um tecido escuro, castanho por exemplo. Mas percebi que, sobre um fundo escuro, o bonito desenho do croché quase desaparece.',
					ru: 'Сначала думала использовать тёмную ткань, например коричневую. Но оказалось, что на тёмном фоне красивый рисунок вязания практически теряется.',
					uk: "Спочатку думала використати темну тканину, наприклад коричневу. Але виявилося, що на темному тлі гарний малюнок в'язання практично губиться."
				}
			},
			{
				type: 'p',
				text: {
					en: 'So I chose a **light-coloured fabric** instead. And that turned out to be the right call - against it, the lace pattern became much more visible.',
					pt: 'Por isso escolhi um **tecido claro**. E foi a decisão certa: contra ele, o padrão rendado ficou muito mais visível.',
					ru: 'Поэтому я выбрала **светлую ткань**. И это оказалось правильным решением: на её фоне ажурный рисунок стал намного заметнее.',
					uk: 'Тому я обрала **світлу тканину**. І це виявилося правильним рішенням: на її тлі ажурний малюнок став набагато помітнішим.'
				}
			},
			{
				type: 'h2',
				text: {
					en: 'The chain and the unusual clasps',
					pt: 'A corrente e os fechos pouco comuns',
					ru: 'Цепочка и необычные карабины',
					uk: 'Ланцюжок і незвичайні карабіни'
				}
			},
			{
				type: 'p',
				text: {
					en: 'For the strap I wanted to use a **gold-toned chain**. It goes well with the dark brown of the bag and makes it a little more dressed-up.',
					pt: 'Para a alça quis usar uma **corrente dourada**. Combina bem com o castanho-escuro da bolsa e dá-lhe um toque mais elegante.',
					ru: 'Для ремешка мне захотелось использовать **золотистую цепочку**. Она хорошо сочетается с тёмно-коричневым цветом сумочки и делает её немного наряднее.',
					uk: 'Для ремінця мені захотілося використати **золотистий ланцюжок**. Він добре поєднується з темно-коричневим кольором сумочки і робить її трохи наряднішою.'
				}
			},
			{
				type: 'p',
				text: {
					en: 'I especially liked the heart-shaped clasps. They turned out to be not only pretty, but also very practical.',
					pt: 'Gostei especialmente dos fechos em forma de coração. Além de bonitos, revelaram-se muito práticos.',
					ru: 'Особенно мне понравились карабины в форме сердечек. Они оказались не только красивыми, но и очень удобными.',
					uk: 'Особливо мені сподобалися карабіни у формі сердечок. Вони виявилися не тільки гарними, а й дуже зручними.'
				}
			},
			{
				type: 'p',
				text: {
					en: 'The chain sometimes twists, and a clasp like this spins freely and helps it untwist. Thanks to that, the strap sits neatly and evenly on the shoulder.',
					pt: 'A corrente às vezes torce-se, e um fecho assim roda livremente e ajuda-a a desenrolar. Graças a isso, a alça assenta bem e direita no ombro.',
					ru: 'Цепочка иногда перекручивается, а такой карабин свободно вращается и помогает ей расправляться. Благодаря этому ремешок красиво и ровно ложится на плечо.',
					uk: 'Ланцюжок іноді перекручується, а такий карабін вільно обертається і допомагає йому розправитися. Завдяки цьому ремінець гарно і рівно лягає на плече.'
				}
			},
			{
				type: 'img',
				src: '/images/journal/brown-lace-crochet-bag/04-chain-and-clasps.webp',
				width: 1280,
				height: 1229,
				alt: {
					en: 'Gold chain and heart-shaped clasps',
					pt: 'Corrente dourada e fechos em forma de coração',
					ru: 'Золотистая цепочка и карабины-сердечки',
					uk: 'Золотистий ланцюжок і карабіни-сердечка'
				}
			},
			{
				type: 'h2',
				text: {
					en: "And here's what came out of it!",
					pt: 'E foi assim que ficou!',
					ru: 'И вот что получилось!',
					uk: 'І ось що вийшло!'
				}
			},
			{
				type: 'p',
				text: {
					en: "Once I'd put all the pieces together - added the lining, the clasp with its little pearl bead, and the chain - the bag finally had its finished look.",
					pt: 'Depois de juntar todas as peças - o forro, o fecho com a pequena pérola e a corrente - a bolsa ganhou finalmente o seu aspeto acabado.',
					ru: 'Когда я соединила все детали, добавила подкладку, застёжку с жемчужной бусинкой и цепочку, сумочка наконец приобрела законченный вид.',
					uk: "Коли я з'єднала всі деталі, додала підкладку, застібку з перлинкою і ланцюжок, сумочка нарешті набула завершеного вигляду."
				}
			},
			{
				type: 'img',
				src: '/images/journal/brown-lace-crochet-bag/05-finished-bag.webp',
				width: 1145,
				height: 1374,
				alt: {
					en: 'The finished brown bag',
					pt: 'A bolsa castanha terminada',
					ru: 'Готовая коричневая сумочка',
					uk: 'Готова коричнева сумочка'
				}
			},
			{
				type: 'p',
				text: {
					en: "I'm really happy with how it turned out.",
					pt: 'Gostei mesmo do resultado.',
					ru: 'Мне очень понравился результат.',
					uk: 'Мені дуже сподобався результат.'
				}
			},
			{
				type: 'p',
				text: {
					en: 'The bag came out **light, small and easy to carry** - exactly what I wanted. Enough room for a phone, a few cards or a little cash, just the essentials.',
					pt: 'A bolsa ficou **leve, pequena e prática** - exatamente como eu queria. Cabe um telemóvel, uns cartões ou algum dinheiro, só o essencial.',
					ru: 'Сумочка получилась **лёгкой, небольшой и удобной** - именно такой, какую я и хотела. В неё можно положить телефон, карточки или немного наличных и взять с собой самое необходимое.',
					uk: 'Сумочка вийшла **легкою, невеликою і зручною** - саме такою, якою я й хотіла. У неї можна покласти телефон, картки або трохи готівки і взяти з собою найнеобхідніше.'
				}
			},
			{
				type: 'p',
				text: {
					en: 'I especially love the combination of dark brown cotton, the light lining, the gold chain and the tiny pearl detail.',
					pt: 'E adoro especialmente a combinação do algodão castanho-escuro, do forro claro, da corrente dourada e do pequeno detalhe em pérola.',
					ru: 'А ещё мне особенно нравится сочетание тёмно-коричневого хлопка, светлой подкладки, золотистой цепочки и маленькой жемчужной детали.',
					uk: 'А ще мені особливо подобається поєднання темно-коричневої бавовни, світлої підкладки, золотистого ланцюжка і маленької перлинової деталі.'
				}
			},
			{
				type: 'p',
				text: {
					en: "And the best part - I tried making something I'd never made before, once again.",
					pt: 'E o melhor de tudo - voltei a experimentar fazer algo que nunca tinha feito.',
					ru: 'И самое приятное - я снова попробовала сделать то, чего раньше никогда не делала.',
					uk: 'І найприємніше - я знову спробувала зробити те, чого раніше ніколи не робила.'
				}
			},
			{
				type: 'p',
				text: {
					en: "I think that's exactly why I love handmade work: **one new idea turns into a thing that didn't exist just yesterday.**",
					pt: 'Acho que é exatamente por isso que adoro o trabalho manual: **uma ideia nova transforma-se numa peça que ontem ainda não existia.**',
					ru: 'Наверное, именно за это я и люблю рукоделие: **одна новая идея превращается в вещь, которой ещё вчера не существовало.**',
					uk: 'Мабуть, саме за це я й люблю рукоділля: **одна нова ідея перетворюється на річ, якої ще вчора не існувало.**'
				}
			},
			{
				type: 'p',
				text: {
					en: 'The bag is ready 🤎',
					pt: 'A bolsa está pronta 🤎',
					ru: 'Сумочка готова 🤎',
					uk: 'Сумочка готова 🤎'
				}
			},
			{
				type: 'p',
				text: {
					en: 'You can see photos, details and availability of this bag in the catalogue.',
					pt: 'Pode ver fotografias, características e disponibilidade desta bolsa no catálogo.',
					ru: 'Посмотреть фотографии, характеристики и наличие этой сумочки можно в галерее.',
					uk: 'Переглянути фотографії, характеристики та наявність цієї сумочки можна в каталозі.'
				}
			},
			{
				type: 'link',
				path: '/products/brown-lace-crochet-bag/',
				text: {
					en: 'View the bag →',
					pt: 'Ver a bolsa →',
					ru: 'Посмотреть сумочку →',
					uk: 'Переглянути сумочку →'
				}
			}
		]
	},
	{
		slug: 'caring-for-beadwork',
		tagKey: 'journal_tagCare',
		date: '2026-04-28',
		readMinutes: 6,
		title: {
			en: 'How to keep beadwork jewellery beautiful for years',
			pt: 'Como manter a beleza das joias em contas durante anos',
			ru: 'Как сохранить красоту изделий из бисера и бусин надолго',
			uk: 'Як надовго зберегти красу виробів із бісеру та намистин'
		},
		excerpt: {
			en: 'Storage, cleaning, and what not to do so the thread lasts for years.',
			pt: 'Armazenamento, limpeza e o que evitar para o fio durar anos.',
			ru: 'Хранение, чистка и что точно не стоит делать, чтобы нить прослужила годы.',
			uk: 'Зберігання, чищення і чого точно не варто робити, щоб нитка прослужила роки.'
		},
		body: [
			{
				type: 'p',
				text: {
					en: 'I love seed beads and beads for the way they play with light. Sometimes you pick up a finished piece, turn it toward the window - and it shines in a completely different way. ✨',
					pt: 'Adoro o bisel e as contas pela forma como brincam com a luz. Às vezes pegamos numa peça pronta, viramo-la para a janela - e ela brilha de um jeito completamente diferente. ✨',
					ru: 'Я очень люблю бисер и бусины за то, как они умеют играть со светом. Иногда возьмёшь готовое изделие в руки, повернёшь его к окну - и оно совсем по-другому засияет. ✨',
					uk: 'Я дуже люблю бісер і намистини за те, як вони вміють грати зі світлом. Іноді береш готовий виріб у руки, повертаєш його до вікна - і він зовсім по-іншому починає сяяти. ✨'
				}
			},
			{
				type: 'p',
				text: {
					en: 'And of course, when you make something like this with your own hands, you want it to stay as beautiful, bright and shiny as it was on day one, for as long as possible.',
					pt: 'E claro, quando fazemos uma peça assim com as nossas próprias mãos, queremos que ela continue tão bonita, vibrante e brilhante quanto no primeiro dia, pelo maior tempo possível.',
					ru: 'И конечно, когда делаешь такую вещь своими руками, хочется, чтобы она как можно дольше оставалась такой же красивой, яркой и блестящей, как в первый день.',
					uk: 'І звісно, коли робиш таку річ власними руками, хочеться, щоб вона якомога довше залишалася такою ж гарною, яскравою і блискучою, як у перший день.'
				}
			},
			{
				type: 'p',
				text: {
					en: "In fact, beadwork and beaded pieces don't need any complicated care. You just need to remember a few small rules. I'd like to share them with you.",
					pt: 'Na verdade, as peças de bisel e contas não exigem cuidados complicados. Basta lembrar algumas pequenas regras. Quero partilhá-las convosco.',
					ru: 'На самом деле изделия из бисера и бусин не требуют какого-то сложного ухода. Нужно просто помнить несколько небольших правил. Хочу поделиться ими с вами.',
					uk: "Насправді вироби з бісеру та намистин не потребують якогось складного догляду. Потрібно просто пам'ятати кілька невеликих правил. Хочу поділитися ними з вами."
				}
			},
			{
				type: 'img',
				src: '/images/products/white-bead-blue-bicone-ring-bracelet/1.webp',
				linkPath: '/products/white-bead-blue-bicone-ring-bracelet/',
				width: 941,
				height: 1672,
				alt: {
					en: 'White beaded bracelet with blue bicone accent',
					pt: 'Pulseira de contas brancas com acento em bicone azul',
					uk: 'Браслет із білого бісеру та синього біконуса',
					ru: 'Браслет из белого бисера и синего биконуса'
				}
			},
			{
				type: 'h2',
				text: {
					en: "💧 Seed beads and beads don't love water",
					pt: '💧 O bisel e as contas não gostam muito de água',
					ru: '💧 Бисер и бусины не очень любят воду',
					uk: '💧 Бісер і намистини не дуже люблять воду'
				}
			},
			{
				type: 'p',
				text: {
					en: "If it's a bracelet, ring or other piece of jewellery, it's best to take it off before a shower, a bath, or a trip to the pool.",
					pt: 'Se for uma pulseira, anel ou outra joia, o melhor é tirá-la antes do duche, do banho ou de ir à piscina.',
					ru: 'Если это браслет, кольцо или другое украшение, лучше снимать его перед душем, ванной или походом в бассейн.',
					uk: 'Якщо це браслет, кільце чи інша прикраса, краще знімати її перед душем, ванною або походом у басейн.'
				}
			},
			{
				type: 'p',
				text: {
					en: "And I'd especially advise against swimming in jewellery in the sea. Salt, water and sun are a wonderful combination for us, but not the best one for beads. 😊",
					pt: 'E, principalmente, não aconselho nadar no mar com joias postas. Sal, água e sol são uma combinação ótima para nós, mas não tanto para o bisel. 😊',
					ru: 'И особенно я бы не советовала купаться в украшениях в море. Соль, вода и солнце - прекрасное сочетание для нас, но не самое лучшее для бисера. 😊',
					uk: 'І особливо я б не радила купатися в прикрасах у морі. Сіль, вода і сонце - чудове поєднання для нас, але не найкраще для бісеру. 😊'
				}
			},
			{
				type: 'p',
				text: {
					en: 'Even if nothing happens to the beads right away, over time their coating can lose its original shine, and the metal parts can darken.',
					pt: 'Mesmo que nada aconteça às contas de imediato, com o tempo o revestimento pode perder o brilho original, e as partes metálicas podem escurecer.',
					ru: 'Даже если с бусинами ничего не случится сразу, со временем их покрытие может потерять первоначальный блеск, а металлические детали - потемнеть.',
					uk: 'Навіть якщо з намистинами нічого не станеться одразу, з часом їхнє покриття може втратити початковий блиск, а металеві деталі - потемніти.'
				}
			},
			{
				type: 'p',
				text: {
					en: "If a piece accidentally gets wet, it's not a big deal. Just gently blot it with a soft cloth and let it dry naturally.",
					pt: 'Se uma peça se molhar por acidente, não há problema. Basta secá-la delicadamente com um pano macio e deixá-la secar naturalmente.',
					ru: 'Если изделие случайно намокло, ничего страшного. Просто аккуратно промокните его мягкой салфеткой и оставьте высохнуть естественным образом.',
					uk: "Якщо виріб випадково намок, нічого страшного. Просто акуратно промокніть його м'якою серветкою і дайте висохнути природним шляхом."
				}
			},
			{
				type: 'img',
				src: '/images/products/white-silver-princess-beaded-bracelet/1.webp',
				linkPath: '/products/white-silver-princess-beaded-bracelet/',
				width: 1448,
				height: 1086,
				alt: {
					en: 'White and silver beaded bracelet',
					pt: 'Pulseira em contas brancas e prateadas',
					uk: 'Браслет з білого та срібного бісеру',
					ru: 'Браслет из белого и серебристого бисера'
				}
			},
			{
				type: 'h2',
				text: {
					en: "☀️ Don't leave it in bright sun for long",
					pt: '☀️ Não deixe muito tempo ao sol forte',
					ru: '☀️ Не оставляйте надолго на ярком солнце',
					uk: '☀️ Не залишайте надовго на яскравому сонці'
				}
			},
			{
				type: 'p',
				text: {
					en: 'Wearing jewellery in summer is, of course, absolutely fine - and encouraged!',
					pt: 'Usar joias no verão é, claro, perfeitamente possível - e recomendado!',
					ru: 'Носить украшения летом, конечно же, можно и нужно!',
					uk: 'Носити прикраси влітку, звісно ж, можна і потрібно!'
				}
			},
			{
				type: 'p',
				text: {
					en: "But I wouldn't recommend storing them where direct sunlight falls on them every day. For example, try not to leave a bracelet or a bag on a windowsill or in a car under the sun for long.",
					pt: 'Mas não aconselho guardá-las onde a luz solar direta incide todos os dias. Por exemplo, evite deixar uma pulseira ou uma bolsa muito tempo no parapeito da janela ou dentro do carro ao sol.',
					ru: 'Но хранить их там, где на них каждый день падают прямые солнечные лучи, я бы не советовала. Например, не стоит надолго оставлять браслет или сумочку на подоконнике или в машине под солнцем.',
					uk: 'Але зберігати їх там, куди щодня потрапляють прямі сонячні промені, я б не радила. Наприклад, не варто надовго залишати браслет або сумочку на підвіконні чи в машині на сонці.'
				}
			},
			{
				type: 'p',
				text: {
					en: 'Some beads have a beautiful coloured, pearlescent or metallic coating, and constant bright sun can gradually change its shade over time.',
					pt: 'Algumas contas têm um belo revestimento colorido, perolado ou metalizado, e o sol forte constante pode, com o tempo, alterar o seu tom.',
					ru: 'Некоторые бусины имеют красивое цветное, перламутровое или металлизированное покрытие, и постоянное яркое солнце со временем может изменить его оттенок.',
					uk: 'Деякі намистини мають гарне кольорове, перламутрове чи металізоване покриття, і постійне яскраве сонце з часом може змінити його відтінок.'
				}
			},
			{
				type: 'h2',
				text: {
					en: '🌸 Perfume and cream first - jewellery after',
					pt: '🌸 Primeiro o perfume e o creme - depois a joia',
					ru: '🌸 Сначала духи и крем - потом украшение',
					uk: '🌸 Спочатку парфуми і крем - потім прикраса'
				}
			},
			{
				type: 'p',
				text: {
					en: "It's a very small habit, but it helps keep jewellery looking beautiful for much longer.",
					pt: 'É um hábito muito simples, mas ajuda a manter as joias bonitas por muito mais tempo.',
					ru: 'Это совсем маленькая привычка, но она помогает сохранить украшения красивыми намного дольше.',
					uk: 'Це зовсім невелика звичка, але вона допомагає зберегти прикраси гарними набагато довше.'
				}
			},
			{
				type: 'p',
				text: {
					en: 'First apply your cream, perfume, hairspray or other cosmetics. Wait a little, and only then put on your bracelet, ring or other piece of jewellery.',
					pt: 'Primeiro aplique o creme, o perfume, o laquê ou outra cosmética. Espere um pouco e só depois coloque a pulseira, o anel ou outra joia.',
					ru: 'Сначала нанесите крем, духи, лак для волос или другую косметику. Подождите немного, а уже потом надевайте браслет, кольцо или другое украшение.',
					uk: 'Спочатку нанесіть крем, парфуми, лак для волосся чи іншу косметику. Трохи зачекайте, а вже потім надягайте браслет, кільце чи іншу прикрасу.'
				}
			},
			{
				type: 'p',
				text: {
					en: 'Try to keep perfume and cosmetics from getting directly onto the beads. Some coatings are quite delicate and can gradually lose their shine.',
					pt: 'Tente evitar que o perfume e os cosméticos caiam diretamente sobre as contas. Alguns revestimentos são bastante delicados e podem perder o brilho aos poucos.',
					ru: 'Старайтесь, чтобы духи и косметические средства не попадали прямо на бусины. Некоторые покрытия довольно нежные и могут постепенно потерять свой блеск.',
					uk: 'Намагайтеся, щоб парфуми та косметичні засоби не потрапляли прямо на намистини. Деякі покриття доволі ніжні і можуть поступово втратити свій блиск.'
				}
			},
			{
				type: 'img',
				src: '/images/products/white-bead-blue-bicone-ring-bracelet/3.webp',
				linkPath: '/products/white-bead-blue-bicone-ring-bracelet/',
				width: 1254,
				height: 1254,
				alt: {
					en: 'Matching ring with white beads and blue bicone accent, close-up',
					pt: 'Anel a condizer de contas brancas com acento em bicone azul, pormenor',
					uk: 'Кільце з білого бісеру та синього біконуса в комплекті, крупним планом',
					ru: 'Кольцо из белого бисера и синего биконуса в комплекте, крупным планом'
				}
			},
			{
				type: 'h2',
				text: {
					en: '👜 Beaded bags love gentle care too',
					pt: '👜 As bolsas de contas também gostam de cuidado delicado',
					ru: '👜 Сумочки из бусин тоже любят бережное отношение',
					uk: '👜 Сумочки з намистин теж люблять дбайливе ставлення'
				}
			},
			{
				type: 'p',
				text: {
					en: "A beaded bag shouldn't be washed or soaked in water.",
					pt: 'Uma bolsa de contas não deve ser lavada nem molhada em água.',
					ru: 'Сумочку из бусин не нужно стирать или замачивать в воде.',
					uk: 'Сумочку з намистин не потрібно прати чи замочувати у воді.'
				}
			},
			{
				type: 'p',
				text: {
					en: 'If it gets a little dusty, it is enough to gently wipe it with a soft dry cloth. If needed, you can use a slightly damp cloth, then let the bag dry well afterwards.',
					pt: 'Se ficar um pouco empoeirada, basta limpá-la delicadamente com um pano macio e seco. Se necessário, pode usar um pano ligeiramente húmido e depois deixar a bolsa secar bem.',
					ru: 'Если она немного запылилась, достаточно осторожно протереть её мягкой сухой салфеткой. При необходимости можно использовать слегка влажную ткань, а потом дать сумочке хорошо высохнуть.',
					uk: "Якщо вона трохи запилилася, достатньо обережно протерти її м'якою сухою серветкою. За потреби можна скористатися злегка вологою тканиною, а потім дати сумочці добре висохнути."
				}
			},
			{
				type: 'p',
				text: {
					en: "And one more piece of advice - don't overload a bag like this.",
					pt: 'E mais um conselho meu - não sobrecarregue esta bolsa.',
					ru: 'И ещё один мой совет - не перегружайте такую сумочку.',
					uk: 'І ще одна моя порада - не перевантажуйте таку сумочку.'
				}
			},
			{
				type: 'p',
				text: {
					en: "Even though I try to use sturdy materials for my pieces, a beaded bag is still a handmade item. It's made for beautiful, useful little things, not for heavy items. 😊",
					pt: 'Apesar de eu tentar usar materiais resistentes nas minhas peças, uma bolsa de contas continua a ser feita à mão. Ela foi criada para pequenos objetos bonitos e úteis, não para coisas pesadas. 😊',
					ru: 'Несмотря на то что для своих изделий я стараюсь использовать прочные материалы, сумочка из бусин всё-таки остаётся ручной работой. Она создана для красивых и нужных мелочей, а не для тяжёлых вещей. 😊',
					uk: 'Попри те, що для своїх виробів я намагаюся використовувати міцні матеріали, сумочка з намистин все ж залишається ручною роботою. Вона створена для гарних і потрібних дрібничок, а не для важких речей. 😊'
				}
			},
			{
				type: 'img',
				src: '/images/products/beaded-evening-bag/1.webp',
				linkPath: '/products/beaded-evening-bag/',
				width: 1086,
				height: 1448,
				alt: {
					en: 'Pearl Tenderness beaded bag with pearls and satin ribbon',
					pt: 'Bolsa Ternura de Pérolas com pérolas e fita de cetim',
					uk: 'Сумочка «Перлинна ніжність» з перлин та атласної стрічки',
					ru: 'Сумочка «Жемчужная нежность» из жемчуга с атласной лентой'
				}
			},
			{
				type: 'img',
				src: '/images/products/black-beaded-coin-purse/2.webp',
				linkPath: '/products/black-beaded-coin-purse/',
				width: 1280,
				height: 1067,
				alt: {
					en: 'Black beaded heart-shaped coin purse clipped to a black leather bag',
					pt: 'Bolsa moedeiro preta em forma de coração, presa a uma bolsa preta de cabedal',
					uk: 'Чорна сумочка-гаманець у формі серця на чорній шкіряній сумці',
					ru: 'Чёрная сумочка-монетница в форме сердца на чёрной кожаной сумке'
				}
			},
			{
				type: 'h2',
				text: {
					en: '🧼 Skip harsh cleaning products',
					pt: '🧼 Não use produtos de limpeza fortes',
					ru: '🧼 Не нужно использовать сильные чистящие средства',
					uk: '🧼 Не варто використовувати сильні миючі засоби'
				}
			},
			{
				type: 'p',
				text: {
					en: 'Sometimes you want to give a piece a really good clean so it shines again. But this is exactly where it is best not to overdo it.',
					pt: 'Às vezes apetece limpar bem uma joia para que volte a brilhar. Mas é aqui que convém não exagerar.',
					ru: 'Иногда хочется хорошенько почистить украшение, чтобы оно снова блестело. Но здесь как раз лучше не переусердствовать.',
					uk: 'Іноді хочеться добряче почистити прикрасу, щоб вона знову заблищала. Але тут якраз краще не перестаратися.'
				}
			},
			{
				type: 'p',
				text: {
					en: 'Alcohol, acetone, dish soap and other household cleaning products are best kept for other purposes.',
					pt: 'O álcool, a acetona, o detergente da loiça e outros produtos de limpeza domésticos são melhor guardados para outros fins.',
					ru: 'Спирт, ацетон, средства для мытья посуды и другие бытовые чистящие средства лучше оставить для других целей.',
					uk: 'Спирт, ацетон, засоби для миття посуду та інші побутові миючі засоби краще залишити для інших цілей.'
				}
			},
			{
				type: 'p',
				text: {
					en: 'In most cases, a soft dry cloth is all seed beads and beads really need.',
					pt: 'Na maioria dos casos, um pano macio e seco é suficiente para o bisel e as contas.',
					ru: 'В большинстве случаев бисеру и бусинам достаточно мягкой сухой салфетки.',
					uk: "У більшості випадків бісеру та намистинам достатньо м'якої сухої серветки."
				}
			},
			{
				type: 'h2',
				text: {
					en: '📦 How I recommend storing your pieces',
					pt: '📦 Como aconselho guardar as peças',
					ru: '📦 Как я советую хранить изделия',
					uk: '📦 Як я раджу зберігати вироби'
				}
			},
			{
				type: 'p',
				text: {
					en: 'Best of all is a dry place, kept separate from other jewellery.',
					pt: 'O ideal é um local seco, separado das outras joias.',
					ru: 'Лучше всего - в сухом месте, отдельно от других украшений.',
					uk: 'Найкраще - у сухому місці, окремо від інших прикрас.'
				}
			},
			{
				type: 'p',
				text: {
					en: "You can put a piece in a small box or a soft pouch. That way the beads won't constantly rub against metal, chains and other jewellery, and are less likely to get scratched.",
					pt: 'Pode colocar a peça numa caixinha ou num saquinho macio. Assim, as contas não ficam a esfregar constantemente em metal, correntes e outras joias, e correm menos risco de riscar.',
					ru: 'Можно положить изделие в небольшую коробочку или мягкий мешочек. Тогда бусины не будут постоянно тереться о металл, цепочки и другие украшения и меньше рискуют поцарапаться.',
					uk: "Можна покласти виріб у невелику коробочку або м'який мішечок. Тоді намистини не будуть постійно тертися об метал, ланцюжки та інші прикраси і менше ризикують подряпатися."
				}
			},
			{
				type: 'p',
				text: {
					en: "The bathroom, though, isn't the best place to keep them - it's too humid there.",
					pt: 'Já a casa de banho não é muito adequada para guardar - é demasiado húmida.',
					ru: 'А вот ванная комната для хранения не очень подходит - там слишком влажно.',
					uk: 'А от ванна кімната для зберігання не дуже підходить - там занадто волого.'
				}
			},
			{
				type: 'p',
				text: {
					en: "I'd suggest storing a beaded bag so that it can simply lie or stand without anything pressing down on it. That way it will keep its shape for longer.",
					pt: 'Sugiro guardar a bolsa de contas de forma que fique deitada ou em pé sem nada a fazer pressão em cima. Assim, mantém a forma por mais tempo.',
					ru: 'Сумочку из бусин я бы советовала хранить так, чтобы она спокойно лежала или стояла и сверху на неё ничего не давило. Тогда она дольше сохранит свою форму.',
					uk: 'Сумочку з намистин я б радила зберігати так, щоб вона спокійно лежала або стояла і зверху на неї нічого не тиснуло. Тоді вона довше збереже свою форму.'
				}
			},
			{
				type: 'img',
				src: '/images/products/white-pearl-bead-necklace/1.webp',
				linkPath: '/products/white-pearl-bead-necklace/',
				width: 1086,
				height: 1448,
				alt: {
					en: 'Necklace of white faux pearls and seed beads',
					pt: 'Colar de pérolas brancas e miçangas',
					uk: 'Намисто з білих штучних перлин і бісеру',
					ru: 'Колье из белого искусственного жемчуга и бисера'
				}
			},
			{
				type: 'h2',
				text: {
					en: '❤️ And most important of all - wear your favourite things',
					pt: '❤️ E o mais importante - use as suas peças favoritas',
					ru: '❤️ И самое главное - носите свои любимые вещи',
					uk: '❤️ І найголовніше - носіть свої улюблені речі'
				}
			},
			{
				type: 'p',
				text: {
					en: "I really don't want you to come away from all this advice thinking that beadwork should be put in a box and only brought out for big occasions. 😊",
					pt: 'Não quero, de todo, que depois de todos estes conselhos vos pareça que as peças de bisel devem ficar guardadas numa caixa e só sair em grandes ocasiões. 😊',
					ru: 'Я совсем не хочу, чтобы после всех этих советов вам показалось, что изделия из бисера нужно положить в коробочку и доставать только по большим праздникам. 😊',
					uk: 'Я зовсім не хочу, щоб після всіх цих порад вам здалося, що вироби з бісеру треба покласти в коробочку і діставати тільки на великі свята. 😊'
				}
			},
			{
				type: 'p',
				text: {
					en: 'Quite the opposite!',
					pt: 'Muito pelo contrário!',
					ru: 'Совсем наоборот!',
					uk: 'Зовсім навпаки!'
				}
			},
			{
				type: 'p',
				text: {
					en: 'Wear them, take them with you, pair them with your favourite clothes, give them as gifts, and enjoy them.',
					pt: 'Usem-nas, levem-nas convosco, combinem-nas com a roupa que mais gostam, ofereçam-nas e desfrutem delas.',
					ru: 'Носите их, берите с собой, сочетайте с любимой одеждой, дарите и получайте удовольствие.',
					uk: 'Носіть їх, беріть із собою, поєднуйте з улюбленим одягом, даруйте і отримуйте задоволення.'
				}
			},
			{
				type: 'p',
				text: {
					en: 'Just treat handmade pieces with a little bit of care.',
					pt: 'Basta tratar as peças artesanais com um pouco de cuidado.',
					ru: 'Просто относитесь к ручной работе с небольшой заботой.',
					uk: 'Просто ставтеся до ручної роботи з невеликою турботою.'
				}
			},
			{
				type: 'p',
				text: {
					en: 'And then your favourite bracelet, a little coin purse or a beaded bag will keep delighting you with its colour and shine for a long time.',
					pt: 'E assim, a pulseira favorita, a pequena bolsa-moedeiro ou a bolsa de contas continuarão a alegrar-vos com a sua cor e brilho por muito tempo.',
					ru: 'И тогда любимый браслет, маленькая сумочка-монетница или сумочка из бусин ещё долго будут радовать вас своим цветом и блеском.',
					uk: 'І тоді улюблений браслет, маленька сумочка-монетниця чи сумочка з намистин ще довго будуть радувати вас своїм кольором і блиском.'
				}
			},
			{
				type: 'p',
				text: {
					en: 'After all, things made by hand also love a little care in return. ❤️',
					pt: 'Afinal, as coisas feitas à mão também gostam um pouco de ser cuidadas. ❤️',
					ru: 'Ведь вещи, сделанные руками, тоже немного любят, когда о них заботятся. ❤️',
					uk: 'Адже речі, зроблені руками, теж трохи люблять, коли про них піклуються. ❤️'
				}
			},
			{
				type: 'img',
				src: '/images/products/bright-mini-bag-for-girl/2.webp',
				linkPath: '/products/bright-mini-bag-for-girl/',
				width: 1448,
				height: 1086,
				alt: {
					en: 'Bright mini beaded bag with matching beaded bracelet',
					pt: 'Mini-bolsa em contas de cores vivas com bracelete em contas a combinar',
					uk: 'Яскрава міні-сумочка з бісеру з відповідним браслетом',
					ru: 'Яркая мини-сумочка из бисера с подходящим браслетом'
				}
			}
		]
	},
	{
		slug: 'beaded-mini-coin-purses',
		tagKey: 'journal_tagWorkshop',
		date: '2026-09-24',
		readMinutes: 5,
		title: {
			en: 'My little beaded coin purses',
			pt: 'As minhas pequenas bolsas-moedeiro de contas',
			ru: 'Мои маленькие сумочки-монетницы',
			uk: 'Мої маленькі сумочки-гаманці з бісеру'
		},
		excerpt: {
			en: 'Beads, a fishing line strong enough for a 15 kg catch, and a growing collection of tiny purses - how one photo online turned into a whole family of colours.',
			pt: 'Contas, um fio de pesca resistente até 15 kg e uma coleção cada vez maior de bolsinhas - como uma fotografia na internet se tornou numa família inteira de cores.',
			ru: 'Бисер, рыболовная леска на 15 кг и целая растущая коллекция маленьких сумочек - как одна фотография в интернете превратилась в семью разных цветов.',
			uk: 'Бісер, риболовна волосінь на 15 кг і ціла зростаюча колекція маленьких сумочок - як одна фотографія в інтернеті перетворилася на родину різних кольорів.'
		},
		body: [
			{
				type: 'p',
				text: {
					en: 'One day I saw a photo online of a tiny beaded coin purse - and I got completely hooked on the idea of making a little masterpiece like that myself.',
					pt: 'Um dia vi na internet uma fotografia de uma pequena bolsa-moedeiro de contas - e fiquei completamente apaixonada pela ideia de fazer sozinha uma pequena obra-prima assim.',
					ru: 'Однажды я увидела в интернете фотографию маленькой сумочки-монетницы из бусин - и загорелась идеей самой сделать такой маленький шедевр.',
					uk: 'Одного разу я побачила в інтернеті фотографію маленької сумочки-гаманця з бісеру - і загорілася ідеєю самій зробити такий маленький шедевр.'
				}
			},
			{
				type: 'p',
				text: {
					en: 'It was tiny, but so unusual and charming that I wanted to try it right away.',
					pt: 'Era mesmo minúscula, mas tão pouco comum e tão querida que quis experimentar logo.',
					ru: 'Она была совсем крошечной, но такой необычной и милой, что мне сразу захотелось попробовать.',
					uk: 'Вона була зовсім крихітною, але такою незвичною і милою, що мені відразу захотілося спробувати.'
				}
			},
			{
				type: 'h2',
				text: {
					en: 'How it all began',
					pt: 'Como tudo começou',
					ru: 'С чего всё началось',
					uk: 'З чого все почалося'
				}
			},
			{
				type: 'p',
				text: {
					en: 'For the purse I needed 6 mm beads, a 5 cm clasp frame, two carabiners, and fishing line.',
					pt: 'Para a bolsa precisei de contas com 6 mm de diâmetro, um fecho de 5 cm, dois mosquetões e fio de nylon.',
					ru: 'Для сумочки мне понадобились бусины диаметром 6 мм, фермуар 5 см, два карабина и леска.',
					uk: 'Для сумочки мені знадобилися намистини діаметром 6 мм, застібка 5 см, два карабіни і волосінь.'
				}
			},
			{
				type: 'p',
				text: {
					en: 'I found the beads and the clasp frame fairly quickly, but the fishing line turned into a real hunt.',
					pt: 'Encontrei as contas e o fecho bastante depressa, mas com o fio de nylon houve um contratempo.',
					ru: 'Бусины и фермуар я нашла довольно быстро, а вот с леской вышла заминка.',
					uk: 'Намистини і застібку я знайшла досить швидко, а от із волосінню вийшла заминка.'
				}
			},
			{
				type: 'p',
				text: {
					en: 'I bought line about 0.5 mm thick from several different shops and tried a few options, but the perfect one turned out to be sold... in a fishing tackle shop!',
					pt: 'Comprei fio com cerca de 0,5 mm de espessura em várias lojas, experimentei diferentes opções, mas o que serviu perfeitamente foi vendido... numa loja de pesca!',
					ru: 'Я покупала леску толщиной около 0,5 мм в разных магазинах, пробовала разные варианты, но идеально подошла леска, которая продавалась... в рыболовном магазине!',
					uk: 'Я купувала волосінь товщиною близько 0,5 мм у різних магазинах, пробувала різні варіанти, але ідеально підійшла волосінь, яка продавалася... в риболовному магазині!'
				}
			},
			{
				type: 'p',
				text: {
					en: 'Yes, that line can hold a fish weighing up to 15 kg! ))',
					pt: 'Sim, com esse fio pode pescar-se peixe até 15 kg! ))',
					ru: 'Да, на эту леску можно ловить рыбу весом до 15 кг! ))',
					uk: 'Так, на цю волосінь можна ловити рибу вагою до 15 кг! ))'
				}
			},
			{
				type: 'p',
				text: {
					en: 'And for the purse, it was, of course, perfect! 😊',
					pt: 'E para a bolsa, claro, também serviu na perfeição! 😊',
					ru: 'Ну и для сумочки она, конечно, подошла! 😊',
					uk: 'Ну а для сумочки вона, звісно ж, підійшла! 😊'
				}
			},
			{
				type: 'h2',
				text: {
					en: 'And the process began...',
					pt: 'E o processo começou...',
					ru: 'И пошёл процесс...',
					uk: 'І почався процес...'
				}
			},
			{
				type: 'p',
				text: {
					en: 'I started weaving the first purse.',
					pt: 'Comecei a tecer a primeira bolsa.',
					ru: 'Начала плести первую сумочку.',
					uk: 'Почала плести першу сумочку.'
				}
			},
			{
				type: 'p',
				text: {
					en: 'Bead by bead, row by row - and slowly, out of separate pearly beads, the shape of the future coin purse began to appear.',
					pt: 'Conta a conta, fiada a fiada - e aos poucos, a partir de contas nacaradas soltas, começou a aparecer a forma da futura bolsa-moedeiro.',
					ru: 'Бусинка за бусинкой, ряд за рядом - и постепенно из отдельных жемчужных бусин начала появляться форма будущей монетницы.',
					uk: "Намистинка за намистинкою, ряд за рядом - і поступово з окремих перламутрових намистин почала з'являтися форма майбутнього гаманця."
				}
			},
			{
				type: 'img',
				src: '/images/journal/beaded-mini-coin-purses/01-first-white-purse.webp',
				linkPath: '/products/white-beaded-coin-purse/',
				width: 1152,
				height: 1536,
				alt: {
					en: 'White beaded coin purse mid-weave',
					pt: 'Bolsa-moedeiro branca a meio da tecelagem',
					ru: 'Белая сумочка-монетница в процессе плетения',
					uk: 'Біла сумочка-гаманець у процесі плетіння'
				}
			},
			{
				type: 'p',
				text: {
					en: "I really loved the process itself. At first it's hard to imagine what the finished piece will look like, but with every new row the purse becomes more and more recognizable.",
					pt: 'Gostei imenso do próprio processo. No início é difícil imaginar como vai ficar a peça terminada, mas a cada nova fiada a bolsa torna-se cada vez mais reconhecível.',
					ru: 'Мне очень нравился сам процесс. Сначала ещё трудно представить, какой получится готовая вещь, но с каждым новым рядом сумочка становится всё заметнее.',
					uk: 'Мені дуже подобався сам процес. Спочатку ще важко уявити, якою вийде готова річ, але з кожним новим рядом сумочка стає все помітнішою.'
				}
			},
			{
				type: 'p',
				text: {
					en: 'You can also clearly see the fishing line in the photo - the thread that everything is woven onto.',
					pt: 'Na fotografia também se vê bem o próprio fio de nylon, sobre o qual assenta toda a tecelagem.',
					ru: 'На фотографии хорошо видно и саму леску, на которой держится всё плетение.',
					uk: 'На фотографії добре видно і саму волосінь, на якій тримається все плетіння.'
				}
			},
			{
				type: 'img',
				src: '/images/journal/beaded-mini-coin-purses/02-line-closeup.webp',
				linkPath: '/products/white-beaded-coin-purse/',
				width: 1152,
				height: 1536,
				alt: {
					en: 'Close-up of the white purse and the fishing line',
					pt: 'Pormenor da bolsa branca e do fio de nylon',
					ru: 'Плетение белой сумочки и леска крупным планом',
					uk: 'Плетіння білої сумочки і волосінь зблизька'
				}
			},
			{
				type: 'p',
				text: {
					en: 'All that was left was to finish the weaving carefully and attach the small metal clasp frame.',
					pt: 'Faltava apenas terminar a tecelagem com cuidado e uni-la ao pequeno fecho metálico.',
					ru: 'Оставалось аккуратно закончить плетение и соединить его с маленьким металлическим фермуаром.',
					uk: "Залишалося акуратно закінчити плетіння і з'єднати його з маленькою металевою застібкою."
				}
			},
			{
				type: 'p',
				text: {
					en: 'And once the first purse started coming together, I already wanted to try something else.',
					pt: 'E quando a primeira bolsa começou a ficar bem, já me apetecia experimentar outra coisa.',
					ru: 'А когда первая сумочка начала получаться, мне уже захотелось попробовать что-нибудь ещё.',
					uk: 'А коли перша сумочка почала виходити, мені вже захотілося спробувати щось інше.'
				}
			},
			{
				type: 'p',
				text: {
					en: 'Why make only a white one?',
					pt: 'Porque fazer só uma branca?',
					ru: 'Почему обязательно делать только белую?',
					uk: "Чому обов'язково робити тільки білу?"
				}
			},
			{
				type: 'p',
				text: {
					en: 'You can mix different colours after all!',
					pt: 'Afinal dá para misturar cores diferentes!',
					ru: 'Можно ведь смешать разные цвета!',
					uk: 'Адже можна змішати різні кольори!'
				}
			},
			{
				type: 'p',
				text: {
					en: "That's how the next one appeared - cheerful and colourful.",
					pt: 'Assim surgiu a seguinte - alegre e colorida.',
					ru: 'Так появилась следующая - весёлая и разноцветная.',
					uk: "Так з'явилася наступна - весела і різнокольорова."
				}
			},
			{
				type: 'img',
				src: '/images/journal/beaded-mini-coin-purses/03-colorful-in-progress.webp',
				linkPath: '/products/colorful-beaded-bag-and-bracelet-set/',
				width: 1536,
				height: 1152,
				alt: {
					en: 'Colourful beaded coin purse in progress',
					pt: 'Bolsa-moedeiro colorida em processo',
					ru: 'Разноцветная сумочка-монетница в процессе работы',
					uk: 'Різнокольорова сумочка-гаманець у процесі роботи'
				}
			},
			{
				type: 'p',
				text: {
					en: "And that's when, I think, it really began. 😊",
					pt: 'E foi aí, acho eu, que tudo começou a sério. 😊',
					ru: 'И вот тут, кажется, всё и началось по-настоящему. 😊',
					uk: 'І ось тут, здається, усе й почалося по-справжньому. 😊'
				}
			},
			{
				type: 'p',
				text: {
					en: 'I wanted to make more and more of them, try different beads, and see just how differently the very same little purse could look.',
					pt: 'Apeteceu-me fazer mais e mais, experimentar contas diferentes e ver como a mesma pequena bolsa pode ficar tão diferente.',
					ru: 'Мне захотелось делать их ещё и ещё, пробовать разные бусины и смотреть, насколько по-разному может выглядеть одна и та же маленькая сумочка.',
					uk: 'Мені захотілося робити їх ще і ще, пробувати різний бісер і дивитися, наскільки по-різному може виглядати та сама маленька сумочка.'
				}
			},
			{
				type: 'h2',
				text: {
					en: 'My little collection',
					pt: 'A minha pequena coleção',
					ru: 'Моя маленькая коллекция',
					uk: 'Моя маленька колекція'
				}
			},
			{
				type: 'p',
				text: {
					en: 'The colourful one turned out really cheerful - it mixed white, pink, yellow, turquoise, red, grey and other little beads.',
					pt: 'A colorida ficou muito alegre - misturaram-se contas brancas, rosa, amarelas, turquesa, vermelhas, cinzentas e outras.',
					ru: 'Разноцветная получилась очень весёлой - в ней смешались белые, розовые, жёлтые, бирюзовые, красные, серые и другие бусинки.',
					uk: 'Різнокольорова вийшла дуже веселою - у ній змішалися білі, рожеві, жовті, бірюзові, червоні, сірі та інші намистини.'
				}
			},
			{
				type: 'p',
				text: {
					en: 'And once I added a handle made of the same colourful beads, plus the carabiners, the purse felt completely finished.',
					pt: 'E quando lhe juntei uma alça feita com as mesmas contas coloridas e os mosquetões, a bolsa ficou completamente terminada.',
					ru: 'А когда я добавила ручку из таких же разноцветных бусин и карабины, сумочка стала совсем законченной.',
					uk: 'А коли я додала ручку з таких самих різнокольорових намистин і карабіни, сумочка стала зовсім завершеною.'
				}
			},
			{
				type: 'img',
				src: '/images/journal/beaded-mini-coin-purses/04-colorful-finished.webp',
				linkPath: '/products/colorful-beaded-bag-and-bracelet-set/',
				width: 1231,
				height: 1277,
				alt: {
					en: 'The finished colourful beaded coin purse',
					pt: 'A bolsa-moedeiro colorida terminada',
					ru: 'Готовая разноцветная сумочка-монетница',
					uk: 'Готова різнокольорова сумочка-гаманець'
				}
			},
			{
				type: 'p',
				text: {
					en: 'Then came calmer, more classic versions.',
					pt: 'Depois surgiram versões mais discretas e clássicas.',
					ru: 'Потом появились более спокойные и классические варианты.',
					uk: "Потім з'явилися спокійніші і класичніші варіанти."
				}
			},
			{
				type: 'p',
				text: {
					en: 'The white one turned out very delicate, almost pearly.',
					pt: 'A branca ficou muito delicada, quase nacarada.',
					ru: 'Белая получилась очень нежной, почти жемчужной.',
					uk: 'Біла вийшла дуже ніжною, майже перламутровою.'
				}
			},
			{
				type: 'p',
				text: {
					en: 'The graphite one was completely different: more restrained and elegant.',
					pt: 'E a grafite - completamente diferente: mais contida e elegante.',
					ru: 'А графитовая - совсем другой: более сдержанной и элегантной.',
					uk: 'А графітова - зовсім інша: більш стримана і елегантна.'
				}
			},
			{
				type: 'img',
				src: '/images/journal/beaded-mini-coin-purses/05-white-and-graphite.webp',
				width: 1448,
				height: 1086,
				alt: {
					en: 'White and graphite beaded coin purses',
					pt: 'Bolsas-moedeiro branca e grafite',
					ru: 'Белая и графитовая сумочки-монетницы',
					uk: 'Біла і графітова сумочки-гаманці'
				}
			},
			{
				type: 'p',
				text: {
					en: "What I especially liked is that just changing the bead colour completely changes the purse's whole character.",
					pt: 'Gostei especialmente de perceber que basta mudar a cor das contas para o carácter da bolsa ficar completamente diferente.',
					ru: 'Мне особенно понравилось, что достаточно изменить только цвет бусин - и характер сумочки становится совершенно другим.',
					uk: 'Мені особливо сподобалося, що достатньо змінити лише колір намистин - і характер сумочки стає зовсім іншим.'
				}
			},
			{
				type: 'p',
				text: {
					en: 'The black one turned out small, strict, and elegant at the same time.',
					pt: 'A preta ficou pequena, séria e ao mesmo tempo elegante.',
					ru: 'Чёрная получилась маленькой, строгой и одновременно нарядной.',
					uk: 'Чорна вийшла маленькою, строгою і водночас нарядною.'
				}
			},
			{
				type: 'img',
				src: '/images/journal/beaded-mini-coin-purses/06-black.webp',
				linkPath: '/products/black-beaded-coin-purse/',
				width: 1448,
				height: 1086,
				alt: {
					en: 'Black beaded coin purse',
					pt: 'Bolsa-moedeiro preta',
					ru: 'Чёрная сумочка-монетница',
					uk: 'Чорна сумочка-гаманець'
				}
			},
			{
				type: 'p',
				text: {
					en: 'Then I wanted something bright.',
					pt: 'Depois apeteceu-me algo vivo.',
					ru: 'Потом мне захотелось чего-нибудь яркого.',
					uk: 'Потім мені захотілося чогось яскравого.'
				}
			},
			{
				type: 'p',
				text: {
					en: 'So the red one appeared.',
					pt: 'Assim surgiu a vermelha.',
					ru: 'Так появилась красная.',
					uk: "Так з'явилася червона."
				}
			},
			{
				type: 'img',
				src: '/images/journal/beaded-mini-coin-purses/07-red.webp',
				linkPath: '/products/red-beaded-mini-coin-purse/',
				width: 1306,
				height: 1204,
				alt: {
					en: 'Red beaded coin purse',
					pt: 'Bolsa-moedeiro vermelha',
					ru: 'Красная сумочка-монетница',
					uk: 'Червона сумочка-гаманець'
				}
			},
			{
				type: 'p',
				text: {
					en: 'And after it - a shimmering silver one.',
					pt: 'E a seguir - uma prateada brilhante.',
					ru: 'А следом - блестящая серебристая.',
					uk: 'А слідом - блискуча срібляста.'
				}
			},
			{
				type: 'img',
				src: '/images/journal/beaded-mini-coin-purses/08-silver.webp',
				linkPath: '/products/silver-beaded-mini-coin-purse/',
				width: 1359,
				height: 1157,
				alt: {
					en: 'Silver beaded coin purse',
					pt: 'Bolsa-moedeiro prateada',
					ru: 'Серебристая сумочка-монетница',
					uk: 'Срібляста сумочка-гаманець'
				}
			},
			{
				type: 'p',
				text: {
					en: 'And, of course, one of my favourites - the pearly white one.',
					pt: 'E, claro, uma das minhas preferidas - a branca nacarada.',
					ru: 'И, конечно, одна из моих любимых - белая жемчужная.',
					uk: 'І, звісно ж, одна з моїх улюблених - біла перламутрова.'
				}
			},
			{
				type: 'p',
				text: {
					en: "I think it's in white that you can really see how unusual plain little beads look once there are enough of them to become a tiny purse.",
					pt: 'Acho que é no branco que se vê melhor como pequenas contas comuns ficam pouco habituais quando há muitas delas e se transformam numa verdadeira bolsinha.',
					ru: 'Мне кажется, именно в белом цвете особенно хорошо видно, насколько необычно смотрятся обычные маленькие бусины, когда их становится много и они превращаются в настоящую крошечную сумочку.',
					uk: 'Мені здається, саме в білому кольорі особливо добре видно, наскільки незвично виглядають звичайні маленькі намистини, коли їх стає багато і вони перетворюються на справжню крихітну сумочку.'
				}
			},
			{
				type: 'img',
				src: '/images/journal/beaded-mini-coin-purses/09-collection.webp',
				width: 1448,
				height: 1086,
				alt: {
					en: 'White, silver and red beaded coin purses',
					pt: 'Bolsas-moedeiro branca, prateada e vermelha',
					ru: 'Белая, серебристая и красная сумочки-монетницы',
					uk: 'Біла, срібляста і червона сумочки-гаманці'
				}
			},
			{
				type: 'h2',
				text: {
					en: 'Not just a coin purse',
					pt: 'Não é só uma bolsa-moedeiro',
					ru: 'Не только монетница',
					uk: 'Не тільки гаманець'
				}
			},
			{
				type: 'p',
				text: {
					en: 'For every purse I made a small handle from beads and added carabiners.',
					pt: 'Para cada bolsa fiz uma pequena alça de contas e acrescentei mosquetões.',
					ru: 'Для каждой сумочки я делала маленькую ручку из бусин и добавляла карабины.',
					uk: 'Для кожної сумочки я робила маленьку ручку з намистин і додавала карабіни.'
				}
			},
			{
				type: 'p',
				text: {
					en: 'So a purse like this can be used in different ways: worn on its own, used to hold a few small things, or clipped onto a bigger bag as an unusual accessory.',
					pt: 'Por isso, uma bolsa destas pode usar-se de formas diferentes: sozinha, para guardar algo pequeno lá dentro, ou presa a uma bolsa maior como um acessório fora do comum.',
					ru: 'Поэтому такую сумочку можно использовать по-разному: носить отдельно, положить внутрь что-нибудь маленькое или прикрепить к большой сумке как необычный аксессуар.',
					uk: 'Тому таку сумочку можна використовувати по-різному: носити окремо, покласти всередину щось маленьке або прикріпити до великої сумки як незвичайний аксесуар.'
				}
			},
			{
				type: 'p',
				text: {
					en: 'And one day my little black coin purse went with me for a walk by the ocean. 😊',
					pt: 'E um dia a minha pequena bolsa preta foi comigo passear junto ao oceano. 😊',
					ru: 'И однажды моя маленькая чёрная монетница отправилась со мной на прогулку к океану. 😊',
					uk: 'І одного разу моя маленька чорна сумочка-гаманець вирушила зі мною на прогулянку до океану. 😊'
				}
			},
			{
				type: 'img',
				src: '/images/journal/beaded-mini-coin-purses/10-black-outdoors.webp',
				linkPath: '/products/black-beaded-coin-purse/',
				width: 1152,
				height: 1536,
				alt: {
					en: 'Black coin purse worn as an accessory on a larger bag',
					pt: 'Bolsa preta usada como acessório numa bolsa maior',
					ru: 'Чёрная монетница как аксессуар на большой сумке',
					uk: 'Чорна сумочка як аксесуар на великій сумці'
				}
			},
			{
				type: 'p',
				text: {
					en: 'I really love this photo.',
					pt: 'Gosto muito desta fotografia.',
					ru: 'Мне очень нравится эта фотография.',
					uk: 'Мені дуже подобається ця фотографія.'
				}
			},
			{
				type: 'p',
				text: {
					en: "Here my little piece isn't sitting at home among beads, line and tools anymore. It became a real accessory and part of a bigger bag.",
					pt: 'Aqui o meu pequeno trabalho já não está em casa, entre contas, fio e ferramentas. Tornou-se um verdadeiro acessório e parte de uma bolsa maior.',
					ru: 'Здесь моя маленькая работа уже не лежит дома среди бусин, лески и инструментов. Она стала настоящим аксессуаром и частью большой сумки.',
					uk: 'Тут моя маленька робота вже не лежить удома серед бісеру, волосіні та інструментів. Вона стала справжнім аксесуаром і частиною великої сумки.'
				}
			},
			{
				type: 'p',
				text: {
					en: 'Did you like my little purses?',
					pt: 'Gostou das minhas pequenas bolsas?',
					ru: 'Понравились мои маленькие сумочки?',
					uk: 'Сподобалися мої маленькі сумочки?'
				}
			},
			{
				type: 'link',
				path: '/products/?category=bags',
				text: {
					en: 'View the beaded coin purses in the catalogue →',
					pt: 'Ver as bolsas-moedeiro de contas no catálogo →',
					ru: 'Посмотреть сумочки-монетницы в галерее →',
					uk: 'Переглянути сумочки-гаманці в каталозі →'
				}
			},
			{
				type: 'h2',
				text: {
					en: 'And then my little purses started to travel...',
					pt: 'E depois as minhas bolsas começaram a viajar...',
					ru: 'А потом мои сумочки начали путешествовать...',
					uk: 'А потім мої сумочки почали подорожувати...'
				}
			},
			{
				type: 'p',
				text: {
					en: 'When I showed my beaded coin purses to friends, they loved them.',
					pt: 'Quando mostrei as minhas bolsas-moedeiro às amigas, elas adoraram.',
					ru: 'Когда я показала свои сумочки-монетницы подругам, они им очень понравились.',
					uk: 'Коли я показала свої сумочки-гаманці подругам, їм дуже сподобалося.'
				}
			},
			{
				type: 'p',
				text: {
					en: 'And I happily gave one away.',
					pt: 'E ofereci uma com muito gosto.',
					ru: 'И я с удовольствием подарила одну.',
					uk: 'І я із задоволенням подарувала одну.'
				}
			},
			{
				type: 'p',
				text: {
					en: 'Then a second one.',
					pt: 'Depois uma segunda.',
					ru: 'Потом вторую.',
					uk: 'Потім другу.'
				}
			},
			{
				type: 'p',
				text: {
					en: 'Then a third... 😊',
					pt: 'Depois uma terceira... 😊',
					ru: 'Потом третью... 😊',
					uk: 'Потім третю... 😊'
				}
			},
			{
				type: 'p',
				text: {
					en: 'Even little girls were delighted by them!',
					pt: 'Até as meninas pequenas ficaram encantadas com elas!',
					ru: 'Даже маленькие девочки были от них в восторге!',
					uk: 'Навіть маленькі дівчатка були від них у захваті!'
				}
			},
			{
				type: 'p',
				text: {
					en: 'I sent the purses to different countries, and little by little my small pieces started travelling around the world.',
					pt: 'Enviei as bolsas para vários países, e aos poucos os meus pequenos trabalhos começaram a viajar pelo mundo.',
					ru: 'Я отправляла сумочки в разные страны, и постепенно мои маленькие работы начали путешествовать по миру.',
					uk: 'Я відправляла сумочки в різні країни, і поступово мої маленькі роботи почали подорожувати світом.'
				}
			},
			{
				type: 'p',
				text: {
					en: 'And I really love thinking that somewhere far from me these little things are living now - things that once started as just a handful of beads, a tiny clasp frame, and that very same fishing line. ))',
					pt: 'E é muito bom pensar que, longe de mim, vivem agora estas pequenas peças que começaram apenas com um punhado de contas, um pequeno fecho e aquele mesmo fio de pesca. ))',
					ru: 'И мне очень приятно думать, что где-то далеко от меня сейчас живут эти маленькие вещицы, которые когда-то начинались всего лишь с горстки бусинок, маленького фермуара и той самой рыболовной лески. ))',
					uk: 'І мені дуже приємно думати, що десь далеко від мене зараз живуть ці маленькі речі, які колись починалися лише з жмені бісеру, маленької застібки і тієї самої риболовної волосіні. ))'
				}
			},
			{
				type: 'p',
				text: {
					en: 'And it all began with one photo online and one simple thought:',
					pt: 'E tudo começou com uma fotografia na internet e um pensamento simples:',
					ru: 'А ведь всё началось с одной фотографии в интернете и простой мысли:',
					uk: 'А адже все почалося з однієї фотографії в інтернеті і простої думки:'
				}
			},
			{
				type: 'p',
				text: {
					en: '"Could I make one like that myself?"',
					pt: '«Será que também consigo fazer uma assim?»',
					ru: '«А смогу ли я сделать такую сама?»',
					uk: '«А чи зможу я зробити таку сама?»'
				}
			},
			{
				type: 'p',
				text: {
					en: 'It turned out - I could. ❤️',
					pt: 'Afinal - consegui. ❤️',
					ru: 'Оказалось - смогу. ❤️',
					uk: 'Виявилося - зможу. ❤️'
				}
			},
			{
				type: 'p',
				text: {
					en: "I think that's exactly why I love handmade work.",
					pt: 'Talvez seja mesmo por isto que adoro o trabalho manual.',
					ru: 'Наверное, именно за это я и люблю рукоделие.',
					uk: 'Напевно, саме за це я і люблю рукоділля.'
				}
			},
			{
				type: 'p',
				text: {
					en: "You see something beautiful, and an idea appears. Then you start looking for materials, you try, sometimes something doesn't work out, you redo it...",
					pt: 'Vê-se algo bonito, e surge uma ideia. Depois começa-se a procurar materiais, experimenta-se, às vezes algo não corre bem, refaz-se...',
					ru: 'Ты видишь что-то красивое, и у тебя появляется идея. Потом начинаешь искать материалы, пробуешь, иногда что-то не получается, переделываешь...',
					uk: "Ти бачиш щось красиве, і в тебе з'являється ідея. Потім починаєш шукати матеріали, пробуєш, іноді щось не виходить, переробляєш..."
				}
			},
			{
				type: 'p',
				text: {
					en: "And then a thing appears in your hands that, not so long ago, didn't exist at all.",
					pt: 'E depois aparece nas nossas mãos uma peça que, até há pouco tempo, não existia.',
					ru: 'А потом в твоих руках появляется вещь, которой ещё совсем недавно не существовало.',
					uk: "А потім у твоїх руках з'являється річ, якої ще зовсім недавно не існувало."
				}
			},
			{
				type: 'p',
				text: {
					en: 'And the best part is when the thing you made starts bringing joy not only to you, but to other people too.',
					pt: 'E o melhor de tudo é quando a peça que fizemos começa a alegrar não só a nós, mas também outras pessoas.',
					ru: 'И самое приятное - когда сделанная тобой вещь начинает радовать не только тебя, но и других людей.',
					uk: 'І найприємніше - коли зроблена тобою річ починає радувати не тільки тебе, а й інших людей.'
				}
			},
			{
				type: 'p',
				text: {
					en: "That's how my little beaded coin purses got their own story. ❤️",
					pt: 'Assim, as minhas pequenas bolsas-moedeiro ganharam a sua própria história. ❤️',
					ru: 'Так мои маленькие сумочки-монетницы получили свою собственную историю. ❤️',
					uk: 'Так мої маленькі сумочки-гаманці отримали свою власну історію. ❤️'
				}
			}
		]
	},
	{
		slug: 'portuguese-cotton',
		tagKey: 'journal_tagWorkshop',
		date: '2026-03-21',
		readMinutes: 7,
		title: {
			en: "Portuguese cotton: why it's the only yarn I knit with",
			pt: 'Algodão português: porque é o único fio que uso',
			ru: 'Португальский хлопок: почему я вяжу только им',
			uk: "Португальська бавовна: чому в'яжу тільки нею"
		},
		excerpt: {
			en: "The yarn that keeps a top's shape and doesn't fade in the sun.",
			pt: 'O fio que mantém a forma de um top e não desbota ao sol.',
			ru: 'Нить, которая держит форму топа и не выцветает на солнце.',
			uk: 'Нитка, яка тримає форму топа і не вицвітає на сонці.'
		}
	},
	{
		slug: 'five-handmade-gift-ideas',
		tagKey: 'journal_tagIdeas',
		date: '2026-09-27',
		readMinutes: 6,
		title: {
			en: 'Gift ideas: five handmade picks',
			pt: 'Ideias de prendas: cinco sugestões artesanais',
			ru: 'Что подарить: пять идей ручной работы',
			uk: "Що подарувати: п'ять ідей ручної роботи"
		},
		excerpt: {
			en: 'A quick cheat sheet for birthdays, weddings, and "just because".',
			pt: 'Uma lista rápida para aniversários, casamentos e "sem motivo".',
			ru: 'Небольшая шпаргалка на день рождения, свадьбу и «просто так».',
			uk: 'Невеличка шпаргалка на день народження, весілля і «просто так».'
		},
		body: [
			{
				type: 'p',
				text: {
					en: 'Five small and big gifts for someone you want to make happy.',
					pt: 'Cinco prendas pequenas e grandes para quem se quer fazer feliz.',
					ru: 'Пять маленьких и больших подарков для тех, кого хочется порадовать.',
					uk: "П'ять маленьких і великих подарунків для тих, кого хочеться порадувати."
				}
			},
			{
				type: 'p',
				text: {
					en: "Sometimes you want to give something special - not necessarily expensive or large. Just a beautiful thing, chosen with the person in mind. Handmade pieces have exactly that small charm: each one is a little different from the next, and carries the warmth of the maker's hands.",
					pt: 'Às vezes apetece oferecer algo especial - não necessariamente caro ou grande. Só uma coisa bonita, escolhida a pensar na pessoa. As peças artesanais têm exactamente esse pequeno encanto: cada uma é um pouco diferente da outra, e guarda o calor das mãos de quem a fez.',
					ru: 'Иногда хочется подарить что-нибудь особенное - не обязательно дорогое или большое. Просто красивую вещь, выбранную с вниманием к человеку. Изделия ручной работы как раз обладают этим маленьким очарованием: каждое немного отличается от другого и хранит тепло рук мастера.',
					uk: "Іноді хочеться подарувати щось особливе - не обов'язково дороге чи велике. Просто гарну річ, обрану з увагою до людини. Вироби ручної роботи якраз мають цю маленьку чарівність: кожен трохи відрізняється від іншого і зберігає тепло рук майстрині."
				}
			},
			{
				type: 'h2',
				text: {
					en: '1. A beaded coin purse',
					pt: '1. Uma bolsa-moedeiro de contas',
					ru: '1. Сумочка-монетница из бусин',
					uk: '1. Сумочка-гаманець з бісеру'
				}
			},
			{
				type: 'p',
				text: {
					en: 'A small, unusual and pretty little bag - a sweet gift for a girl or young woman. It can hold coins, a small piece of jewellery, or some other little treasure.',
					pt: 'Uma bolsinha pequena, pouco comum e bonita - uma prenda querida para uma menina ou jovem. Pode guardar moedas, uma pequena joia, ou algum mimo que seja especial para a pessoa.',
					ru: 'Маленькая, необычная и нарядная сумочка - милый подарок для девочки или молодой девушки. В неё можно положить монетки, небольшое украшение или какую-нибудь дорогую сердцу мелочь.',
					uk: 'Маленька, незвичайна і святкова сумочка - милий подарунок для дівчинки чи молодої дівчини. У неї можна покласти монетки, невелику прикрасу або якусь дорогу серцю дрібничку.'
				}
			},
			{
				type: 'p',
				text: {
					en: 'The purse itself can also become a small ornament - the beads catch the light beautifully, and its tiny size gives it a special charm.',
					pt: 'A própria bolsa também pode tornar-se um pequeno adorno - as contas brilham lindamente à luz, e o tamanho miniatura dá-lhe um charme especial.',
					ru: 'А ещё сама сумочка может стать маленьким украшением - бусины красиво переливаются на свету, а миниатюрный размер придаёт ей особое очарование.',
					uk: 'А ще сама сумочка може стати маленькою прикрасою - намистини гарно переливаються на світлі, а мініатюрний розмір надає їй особливого шарму.'
				}
			},
			{
				type: 'img',
				src: '/images/products/red-beaded-mini-coin-purse/1.webp',
				linkPath: '/products/red-beaded-mini-coin-purse/',
				width: 1448,
				height: 1086,
				alt: {
					en: 'Red beaded mini coin purse',
					pt: 'Mini bolsa moedeiro vermelha em contas',
					uk: 'Міні сумочка-гаманець з червоного бісеру',
					ru: 'Мини сумочка монетница из красного бисера'
				}
			},
			{
				type: 'p',
				text: {
					en: 'But a little purse like this has another role too - as a decoration for a bigger bag. Just clip it onto the handle, and a familiar bag gets a whole new mood. A little beaded purse looks like a charm or an ornament, while staying a real, tiny bag in its own right.',
					pt: 'Mas uma bolsinha assim também pode ter outro papel - como enfeite para uma bolsa maior. Basta prendê-la à asa, e uma bolsa habitual ganha um ar completamente diferente. Uma pequena bolsa de contas parece um pingente ou um adorno, mas continua a ser uma verdadeira mini-bolsa.',
					ru: 'Но у такой малышки может быть и ещё одна роль - украшение для большой сумки. Достаточно прикрепить её к ручке, и привычная сумка получает совсем другое настроение. Маленькая сумочка из бусин выглядит как подвеска или украшение, но при этом остаётся настоящей миниатюрной сумочкой.',
					uk: 'Але в такої малючки може бути і ще одна роль - прикраса для великої сумки. Достатньо причепити її до ручки, і звична сумка отримує зовсім інший настрій. Маленька сумочка з бісеру виглядає як підвіска чи прикраса, але при цьому залишається справжньою мініатюрною сумочкою.'
				}
			},
			{
				type: 'p',
				text: {
					en: 'I love it when one small detail can make a familiar thing feel a little more unusual and personal.',
					pt: 'Gosto quando um pequeno detalhe consegue tornar algo familiar um pouco mais especial e pessoal.',
					ru: 'Мне нравится, когда одна маленькая деталь способна сделать знакомую вещь чуть более необычной и индивидуальной.',
					uk: 'Мені подобається, коли одна маленька деталь здатна зробити знайому річ трохи незвичнішою й індивідуальнішою.'
				}
			},
			{
				type: 'img',
				src: '/images/products/black-beaded-coin-purse/2.webp',
				linkPath: '/products/black-beaded-coin-purse/',
				width: 1280,
				height: 1067,
				alt: {
					en: 'Black beaded heart-shaped coin purse clipped to a black leather bag',
					pt: 'Bolsa moedeiro preta em forma de coração, presa a uma bolsa preta de cabedal',
					uk: 'Чорна сумочка-гаманець у формі серця на чорній шкіряній сумці',
					ru: 'Чёрная сумочка-монетница в форме сердца на чёрной кожаной сумке'
				}
			},
			{
				type: 'link',
				path: '/journal/beaded-mini-coin-purses/',
				text: {
					en: 'Read the story of my coin purses →',
					pt: 'Ler a história das minhas bolsas-moedeiro →',
					ru: 'История сумочек-монетниц →',
					uk: 'Читати історію моїх сумочок-гаманців →'
				}
			},
			{
				type: 'h2',
				text: {
					en: '2. A handmade bracelet',
					pt: '2. Uma pulseira artesanal',
					ru: '2. Браслет ручной работы',
					uk: '2. Браслет ручної роботи'
				}
			},
			{
				type: 'p',
				text: {
					en: "A bracelet is a small and very personal gift for a friend, sister or daughter. It's easy to match to a mood: delicate, romantic, bright, or simply understated.",
					pt: 'Uma pulseira é uma prenda pequena e muito pessoal para uma amiga, irmã ou filha. É fácil de escolher conforme o estilo: delicada, romântica, vibrante ou bem simples.',
					ru: 'Браслет - небольшой и очень личный подарок подруге, сестре или дочери. Его легко подобрать по настроению: нежный, романтичный, яркий или совсем лаконичный.',
					uk: 'Браслет - невеликий і дуже особистий подарунок подрузі, сестрі чи доньці. Його легко підібрати за настроєм: ніжний, романтичний, яскравий або зовсім лаконічний.'
				}
			},
			{
				type: 'p',
				text: {
					en: 'Every bracelet has its own character. "Princess", "Little Flower" and "Tenderness" turned out completely different from one another, though each stays a light, feminine piece.',
					pt: 'Cada pulseira tem o seu próprio carácter. "Princesa", "Florzinha" e "Ternura" ficaram completamente diferentes umas das outras, embora todas continuem a ser peças leves e femininas.',
					ru: 'У каждого браслета свой характер. «Принцесса», «Цветочек» и «Нежность» получились совершенно разными, хотя каждый из них остаётся лёгким и женственным украшением.',
					uk: 'У кожного браслета свій характер. «Принцеса», «Квіточка» і «Ніжність» вийшли зовсім різними, хоча кожен із них залишається легкою жіночною прикрасою.'
				}
			},
			{
				type: 'img',
				src: '/images/products/white-silver-princess-beaded-bracelet/1.webp',
				linkPath: '/products/white-silver-princess-beaded-bracelet/',
				width: 1448,
				height: 1086,
				alt: {
					en: 'White and silver beaded bracelet',
					pt: 'Pulseira em contas brancas e prateadas',
					uk: 'Браслет з білого та срібного бісеру',
					ru: 'Браслет из белого и серебристого бисера'
				}
			},
			{
				type: 'img',
				src: '/images/products/white-gold-flower-beaded-bracelet/1.webp',
				linkPath: '/products/white-gold-flower-beaded-bracelet/',
				width: 1448,
				height: 1086,
				alt: {
					en: 'White and gold beaded bracelet with a flower motif',
					pt: 'Pulseira em contas brancas e douradas com motivo floral',
					uk: 'Браслет із квітковим візерунком з білого та золотистого бісеру',
					ru: 'Браслет с цветочным узором из белого и золотистого бисера'
				}
			},
			{
				type: 'img',
				src: '/images/products/tenderness-beaded-bracelet/1.webp',
				linkPath: '/products/tenderness-beaded-bracelet/',
				width: 1448,
				height: 1086,
				alt: {
					en: 'Delicate hand-woven beaded bracelet',
					pt: 'Pulseira delicada em contas, tecida à mão',
					uk: 'Ніжний браслет із бісеру ручної роботи',
					ru: 'Нежный браслет из бисера ручной работы'
				}
			},
			{
				type: 'h2',
				text: {
					en: '3. A handmade bag',
					pt: '3. Uma bolsa artesanal',
					ru: '3. Сумочка ручной работы',
					uk: '3. Сумочка ручної роботи'
				}
			},
			{
				type: 'p',
				text: {
					en: 'A bag is a more noticeable gift, but still a very personal one. It can become part of a favourite look and stay with its owner for more than one season.',
					pt: 'Uma bolsa é já uma prenda mais visível, mas continua a ser muito pessoal. Pode tornar-se parte de um look preferido e acompanhar a sua dona por mais do que uma estação.',
					ru: 'Сумочка - подарок уже более заметный, но при этом очень личный. Она может стать частью любимого образа и сопровождать свою хозяйку не один сезон.',
					uk: 'Сумочка - подарунок уже помітніший, але водночас дуже особистий. Вона може стати частиною улюбленого образу і супроводжувати свою господиню не один сезон.'
				}
			},
			{
				type: 'p',
				text: {
					en: "I especially love pieces where the interesting texture and details aren't obvious at first glance. You want to look closer, touch them, notice the weave, the shape of the handles, the clasp.",
					pt: 'Gosto especialmente de peças em que a textura e os detalhes interessantes não se notam logo à primeira vista. Dá vontade de as observar mais de perto, tocar-lhes, reparar na tecelagem, na forma das asas, no fecho.',
					ru: 'Мне особенно нравятся вещи, в которых интересная фактура и детали заметны не сразу. Их хочется рассматривать поближе, прикасаться к ним, замечать плетение, форму ручек, застёжку.',
					uk: 'Мені особливо подобаються речі, в яких цікава фактура і деталі помітні не одразу. Їх хочеться роздивлятися зблизька, торкатися, помічати плетіння, форму ручок, застібку.'
				}
			},
			{
				type: 'img',
				src: '/images/products/white-crochet-bag/1.webp',
				linkPath: '/products/white-crochet-bag/',
				width: 1122,
				height: 1402,
				alt: {
					en: 'White crochet bag',
					pt: 'Bolsa branca em croché',
					uk: "Біла в'язана сумочка гачком",
					ru: 'Вязаная белая сумочка'
				}
			},
			{
				type: 'img',
				src: '/images/products/brown-lace-crochet-bag/2.webp',
				linkPath: '/products/brown-lace-crochet-bag/',
				width: 1067,
				height: 1280,
				alt: {
					en: 'Brown lace crochet bag with a gold chain strap and heart-shaped clasps',
					pt: 'Bolsa em croché rendado castanha com corrente dourada e fechos em coração',
					uk: 'Коричнева ажурна сумочка із золотистим ланцюжком і карабінами-сердечками',
					ru: 'Коричневая ажурная сумочка с золотистой цепочкой и карабинами-сердечками'
				}
			},
			{
				type: 'link',
				path: '/journal/brown-lace-crochet-bag/',
				text: {
					en: 'Read how this bag was made →',
					pt: 'Ler como esta bolsa foi feita →',
					ru: 'История создания этой сумочки →',
					uk: 'Читати історію створення цієї сумочки →'
				}
			},
			{
				type: 'h2',
				text: {
					en: '4. A beaded piece of jewellery or accessory',
					pt: '4. Uma joia ou acessório de contas',
					ru: '4. Украшение или аксессуар из бисера',
					uk: '4. Прикраса або аксесуар з бісеру'
				}
			},
			{
				type: 'p',
				text: {
					en: 'Sometimes the best gift is a very small one. A necklace, a keychain or a little beaded accessory can be given just because, with no special occasion needed.',
					pt: 'Às vezes a melhor prenda é bem pequena. Um colar, um porta-chaves ou um pequeno acessório de contas pode ser oferecido só porque sim, sem motivo especial.',
					ru: 'Иногда лучший подарок - совсем небольшой. Колье, брелок или маленький аксессуар из бисера можно подарить просто так, без особенного повода.',
					uk: 'Іноді найкращий подарунок - зовсім невеликий. Намисто, брелок або маленький аксесуар з бісеру можна подарувати просто так, без особливого приводу.'
				}
			},
			{
				type: 'p',
				text: {
					en: "These pieces draw you in with their details: the mix of beads, the shine, the colour, and the careful handwork. And that's exactly why a small gift can feel very personal - especially when it's chosen with the person's character and favourite colours in mind.",
					pt: 'Estas peças conquistam pelos detalhes: a combinação das contas, o brilho, a cor e o trabalho manual cuidado. E é exactamente por isso que uma prenda pequena pode ser muito pessoal - sobretudo quando é escolhida a pensar no carácter e nas cores preferidas da pessoa.',
					ru: 'Такие вещи привлекают деталями: сочетанием бусин, блеском, цветом и аккуратной ручной работой. И именно поэтому небольшой подарок может оказаться очень личным - особенно если выбрать его, думая о характере и любимых цветах человека.',
					uk: 'Такі речі приваблюють деталями: поєднанням намистин, блиском, кольором і акуратною ручною роботою. І саме тому невеликий подарунок може виявитися дуже особистим - особливо якщо обрати його, думаючи про характер і улюблені кольори людини.'
				}
			},
			{
				type: 'img',
				src: '/images/products/white-pearl-bead-necklace/1.webp',
				linkPath: '/products/white-pearl-bead-necklace/',
				width: 1086,
				height: 1448,
				alt: {
					en: 'Necklace of white faux pearls and seed beads',
					pt: 'Colar de pérolas brancas e miçangas',
					uk: 'Намисто з білих штучних перлин і бісеру',
					ru: 'Колье из белого искусственного жемчуга и бисера'
				}
			},
			{
				type: 'img',
				src: '/images/products/red-beaded-heart-keychain/1.webp',
				linkPath: '/products/red-beaded-heart-keychain/',
				width: 1086,
				height: 1448,
				alt: {
					en: 'Red beaded heart-shaped keychain',
					pt: 'Porta-chaves em forma de coração em contas vermelhas',
					uk: 'Брелок у вигляді серця з червоного бісеру',
					ru: 'Брелок в виде сердца из красного бисера'
				}
			},
			{
				type: 'h2',
				text: {
					en: '5. A knitted piece',
					pt: '5. Uma peça em croché',
					ru: '5. Вязаная вещь',
					uk: "5. В'язана річ"
				}
			},
			{
				type: 'p',
				text: {
					en: "Knitted things are associated with warmth and care. A crochet hat can become a light, unusual addition to a summer look, while a soft white top is a cosy piece you'll enjoy wearing again and again.",
					pt: 'As peças em croché associam-se a carinho e conforto. Um chapéu pode tornar-se um complemento leve e pouco comum para um look de verão, e uma blusa branca e macia é uma peça aconchegante que se gosta de usar vezes sem conta.',
					ru: 'Вязаные вещи ассоциируются с теплом и заботой. Панамка может стать лёгким и необычным дополнением летнего образа, а мягкая белая кофта - уютной вещью, которую приятно носить снова и снова.',
					uk: "В'язані речі асоціюються з теплом і турботою. Панамка може стати легким і незвичним доповненням літнього образу, а м'яка біла кофточка - затишною річчю, яку приємно носити знову і знову."
				}
			},
			{
				type: 'p',
				text: {
					en: 'It\'s especially lovely when a piece is made for one specific person - with the right size, colour, and small details that make it truly "theirs".',
					pt: 'É especialmente bonito quando uma peça é feita para uma pessoa em concreto - com o tamanho certo, a cor certa e pequenos detalhes que a tornam verdadeiramente "sua".',
					ru: 'Особенно приятно, когда такая вещь создаётся для конкретного человека - с подходящим размером, цветом и небольшими деталями, которые делают её именно «своей».',
					uk: 'Особливо приємно, коли така річ створюється для конкретної людини - з відповідним розміром, кольором і невеликими деталями, які роблять її саме «своєю».'
				}
			},
			{
				type: 'img',
				src: '/images/products/crochet-panama-hat/1.webp',
				linkPath: '/products/crochet-panama-hat/',
				width: 1448,
				height: 1086,
				alt: {
					en: 'Crochet panama hat',
					pt: 'Chapéu panamá em croché',
					uk: "В'язана панама гачком",
					ru: 'Панама'
				}
			},
			{
				type: 'img',
				src: '/images/products/white-cotton-motif-crochet-top/1.webp',
				linkPath: '/products/white-cotton-motif-crochet-top/',
				width: 1448,
				height: 1086,
				alt: {
					en: 'White cotton crochet top made from joined motifs',
					pt: 'Blusa branca em croché de algodão, feita de motivos unidos',
					uk: "Біла кофточка, пов'язана з окремих мотивів",
					ru: 'Белая кофточка, связанная из отдельных мотивов'
				}
			},
			{
				type: 'p',
				text: {
					en: "You don't always need a big occasion to give a gift. Sometimes it's enough to see a beautiful thing and think: \"she'll love this.\"",
					pt: 'Nem sempre é preciso um grande motivo para fazer uma prenda. Às vezes basta ver uma coisa bonita e pensar logo: "ela vai adorar isto."',
					ru: 'Не всегда нужен большой повод, чтобы сделать подарок. Иногда достаточно увидеть красивую вещь и сразу подумать: «Это ей понравится».',
					uk: 'Не завжди потрібен великий привід, щоб зробити подарунок. Іноді достатньо побачити гарну річ і одразу подумати: «Їй це сподобається».'
				}
			},
			{
				type: 'p',
				text: {
					en: 'And if none of the finished pieces is quite the right one, you can pick an idea you like and talk about a similar piece, made specially for its future owner.',
					pt: 'E se, entre as peças já feitas, não encontrar exactamente a certa, pode escolher uma ideia de que goste e combinar uma peça semelhante, feita especialmente para a sua futura dona.',
					ru: 'А если среди готовых работ не нашлось именно той, можно выбрать понравившуюся идею и обсудить похожее изделие, созданное специально для будущей хозяйки.',
					uk: 'А якщо серед готових робіт не знайшлося саме тієї, можна обрати ідею, яка сподобалася, і обговорити схожий виріб, створений спеціально для майбутньої господині.'
				}
			}
		]
	},
	{
		slug: 'measuring-for-a-knitted-top',
		tagKey: 'journal_tagCare',
		date: '2026-02-14',
		readMinutes: 4,
		title: {
			en: 'How to take measurements for a knitted top',
			pt: 'Como tirar medidas para um top de tricô',
			ru: 'Как снять мерки для вязаного топа',
			uk: "Як зняти мірки для в'язаного топа"
		},
		excerpt: {
			en: 'Three measurements, a tape measure, and ten minutes - for a perfect fit.',
			pt: 'Três medidas, uma fita métrica e dez minutos - para um caimento perfeito.',
			ru: 'Три замера, сантиметровая лента и десять минут - и вещь сядет идеально.',
			uk: 'Три заміри, сантиметрова стрічка і десять хвилин - і річ сяде ідеально.'
		}
	}
];

export const journalTagKeys = [
	'journal_tagMaterials',
	'journal_tagWorkshop',
	'journal_tagCare',
	'journal_tagIdeas'
];
