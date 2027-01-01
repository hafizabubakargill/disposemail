// Hand-written translations for hard-coded UI strings, keyed by the English text.
type Entry = { es: string; pt: string; ru: string; zh: string };
export const dict: Record<string, Entry> = {
  "Email Hosting Lookup: Find Who Hosts a Domain's Email": {
      "es": "Consulta de alojamiento de correo: quién aloja el correo de un dominio",
      "pt": "Consulta de hospedagem de e-mail: quem hospeda o e-mail de um domínio",
      "ru": "Проверка почтового хостинга: кто обслуживает почту домена",
      "zh": "邮箱托管查询：查看域名邮件由谁托管"
  },
  "Free email hosting lookup: enter a domain or email address to see which provider hosts its mail, with MX, SPF, DMARC and other DNS records. No signup.": {
      "es": "Consulta gratis de alojamiento de correo: escribe un dominio o una dirección y mira qué proveedor aloja su correo, con registros MX, SPF, DMARC y DNS. Sin registro.",
      "pt": "Consulta gratuita de hospedagem de e-mail: digite um domínio ou endereço e veja qual provedor hospeda o e-mail, com registros MX, SPF, DMARC e DNS. Sem cadastro.",
      "ru": "Бесплатная проверка почтового хостинга: введите домен или адрес и узнайте провайдера почты, а также записи MX, SPF, DMARC и другие DNS-записи. Без регистрации.",
      "zh": "免费邮箱托管查询：输入域名或邮箱地址，查看邮件由哪家服务商托管，并显示 MX、SPF、DMARC 等 DNS 记录。无需注册。"
  },
  "Email Hosting Lookup": {
      "es": "Consulta de alojamiento de correo",
      "pt": "Consulta de hospedagem de e-mail",
      "ru": "Проверка почтового хостинга",
      "zh": "邮箱托管查询"
  },
  "Enter a domain or email address to see who hosts its email, along with MX, SPF, DMARC and other DNS records. Free, no signup.": {
      "es": "Escribe un dominio o una dirección para ver quién aloja su correo, junto con los registros MX, SPF, DMARC y DNS. Gratis y sin registro.",
      "pt": "Digite um domínio ou endereço para ver quem hospeda o e-mail, junto com os registros MX, SPF, DMARC e DNS. Grátis e sem cadastro.",
      "ru": "Введите домен или адрес, чтобы узнать, кто обслуживает почту, и посмотреть записи MX, SPF, DMARC и другие. Бесплатно и без регистрации.",
      "zh": "输入域名或邮箱地址，查看邮件托管商以及 MX、SPF、DMARC 等 DNS 记录。免费，无需注册。"
  },
  "How do I find who hosts a domain's email?": {
      "es": "¿Cómo saber quién aloja el correo de un dominio?",
      "pt": "Como descobrir quem hospeda o e-mail de um domínio?",
      "ru": "Как узнать, кто обслуживает почту домена?",
      "zh": "如何查询域名邮件由谁托管？"
  },
  "Enter the domain above. The tool reads its MX records and names the provider, such as Google Workspace, Microsoft 365 or Zoho Mail, when it recognises the mail server. If the domain sits behind a mail filter or a forwarding service, the result shows that service, because the mailbox behind it is not visible in public DNS.": {
      "es": "Escribe el dominio arriba. La herramienta lee sus registros MX y nombra al proveedor, como Google Workspace, Microsoft 365 o Zoho Mail, cuando reconoce el servidor de correo. Si el dominio usa un filtro de correo o un servicio de reenvío, el resultado muestra ese servicio, porque el buzón que hay detrás no aparece en el DNS público.",
      "pt": "Digite o domínio acima. A ferramenta lê os registros MX e informa o provedor, como Google Workspace, Microsoft 365 ou Zoho Mail, quando reconhece o servidor de e-mail. Se o domínio usa um filtro de e-mail ou um serviço de encaminhamento, o resultado mostra esse serviço, porque a caixa postal por trás dele não aparece no DNS público.",
      "ru": "Введите домен выше. Инструмент читает его MX-записи и называет провайдера, например Google Workspace, Microsoft 365 или Zoho Mail, если узнаёт почтовый сервер. Если домен использует почтовый фильтр или пересылку, будет показан этот сервис, потому что ящик за ним не виден в публичном DNS.",
      "zh": "在上方输入域名。本工具读取其 MX 记录，并在识别出邮件服务器时给出服务商名称，例如 Google Workspace、Microsoft 365 或 Zoho Mail。如果该域名使用邮件过滤或转发服务，结果显示的是该服务，因为其背后的邮箱不会出现在公共 DNS 中。"
  },
  "Email DNS & MX Lookup for Any Domain": {
      "es": "Consulta DNS y MX de correo de cualquier dominio",
      "pt": "Consulta DNS e MX de e-mail de qualquer domínio",
      "ru": "DNS и MX почты для любого домена",
      "zh": "任意域名的邮箱 DNS 与 MX 查询"
  },
  "What Is My IP Address? Free IP Lookup": {
      "es": "¿Cuál es mi dirección IP? Consulta de IP gratis",
      "pt": "Qual é o meu endereço IP? Consulta de IP grátis",
      "ru": "Какой у меня IP-адрес? Бесплатная проверка IP",
      "zh": "我的 IP 地址是什么？免费 IP 查询"
  },
  "Privacy & Security Blog: Tips and Guides": {
      "es": "Blog de privacidad y seguridad: consejos y guías",
      "pt": "Blog de privacidade e segurança: dicas e guias",
      "ru": "Блог о приватности и безопасности: советы и руководства",
      "zh": "隐私与安全博客：技巧与指南"
  },
  "When the recipient opens your link and clicks Reveal, the server hands over the encrypted note and deletes its record in the same step, so the link works only once.": {
      "es": "Cuando el destinatario abre tu enlace y pulsa Mostrar, el servidor entrega la nota cifrada y elimina su registro en el mismo paso, por lo que el enlace solo funciona una vez.",
      "pt": "Quando o destinatário abre seu link e clica em Revelar, o servidor entrega a nota criptografada e apaga o registro na mesma etapa, então o link funciona uma única vez.",
      "ru": "Когда получатель открывает вашу ссылку и нажимает «Показать», сервер отдаёт зашифрованную заметку и в тот же момент удаляет запись, поэтому ссылка работает только один раз.",
      "zh": "收件人打开链接并点击“显示”后，服务器会交出加密笔记并在同一步骤删除记录，因此链接只能使用一次。"
  },
  "Your browser encrypts the note before it is sent, and the key stays in the part of the link after the # sign, which is never sent to the server. We only ever store ciphertext, so we cannot read your note, and it is deleted after one view or after 24 hours.": {
      "es": "Tu navegador cifra la nota antes de enviarla y la clave queda en la parte del enlace posterior al símbolo #, que nunca se envía al servidor. Solo almacenamos texto cifrado, así que no podemos leer tu nota, y se elimina tras una lectura o a las 24 horas.",
      "pt": "Seu navegador criptografa a nota antes de enviá-la e a chave fica na parte do link depois do símbolo #, que nunca é enviada ao servidor. Armazenamos apenas texto cifrado, então não podemos ler sua nota, e ela é apagada após uma visualização ou após 24 horas.",
      "ru": "Ваш браузер шифрует заметку перед отправкой, а ключ остаётся в части ссылки после знака #, которая никогда не отправляется на сервер. Мы храним только шифротекст, поэтому не можем прочитать вашу заметку, и она удаляется после одного просмотра или через 24 часа.",
      "zh": "您的浏览器会在发送前加密笔记，密钥保存在链接中 # 符号之后的部分，该部分不会发送到服务器。我们只存储密文，因此无法读取您的笔记，笔记会在被查看一次后或 24 小时后删除。"
  },
  "Cookie settings": {
    "es": "Configuración de cookies",
    "pt": "Configurações de cookies",
    "ru": "Настройки cookie",
    "zh": "Cookie 设置"
  },
  "Accept all": {
    "es": "Aceptar todas",
    "pt": "Aceitar todos",
    "ru": "Принять все",
    "zh": "全部接受"
  },
  "Reject non-essential": {
    "es": "Rechazar las no esenciales",
    "pt": "Rejeitar não essenciais",
    "ru": "Отклонить необязательные",
    "zh": "拒绝非必要项"
  },
  "We use necessary cookies to make the site work. With your permission we also use analytics and advertising cookies to improve the site and keep it free. You can change your choice at any time from Cookie settings in the footer.": {
    "es": "Usamos cookies necesarias para que el sitio funcione. Con tu permiso, también usamos cookies de analítica y publicidad para mejorar el sitio y mantenerlo gratuito. Puedes cambiar tu elección en cualquier momento desde Configuración de cookies, en el pie de página.",
    "pt": "Usamos cookies necessários para o site funcionar. Com a sua permissão, também usamos cookies de análise e publicidade para melhorar o site e mantê-lo gratuito. Você pode mudar sua escolha a qualquer momento em Configurações de cookies, no rodapé.",
    "ru": "Мы используем необходимые файлы cookie для работы сайта. С вашего разрешения мы также используем аналитические и рекламные cookie, чтобы улучшать сайт и сохранять его бесплатным. Вы можете изменить выбор в любой момент через «Настройки cookie» внизу страницы.",
    "zh": "我们使用必要的 Cookie 来保证网站运行。经你许可，我们还会使用分析和广告 Cookie 来改进网站并保持免费。你可以随时通过页脚的“Cookie 设置”更改选择。"
  },
  "We value your privacy": {
    "es": "Tu privacidad nos importa",
    "pt": "Valorizamos sua privacidade",
    "ru": "Мы ценим вашу приватность",
    "zh": "我们重视你的隐私"
  },
  "About DisposeMail": {
    "es": "Acerca de DisposeMail",
    "pt": "Sobre o DisposeMail",
    "ru": "О DisposeMail",
    "zh": "关于 DisposeMail"
  },
  "Access our suite of privacy & developer tools directly from the extension popup: test credit cards, secure passwords, QR codes, and more at your fingertips.": {
    "es": "Accede a nuestro conjunto de herramientas de privacidad y desarrollo directamente desde la ventana de la extensión: tarjetas de prueba, contraseñas seguras, códigos QR y mucho más al alcance de tu mano.",
    "pt": "Acesse nosso conjunto de ferramentas de privacidade e desenvolvimento direto no pop-up da extensão: cartões de teste, senhas seguras, códigos QR e muito mais ao seu alcance.",
    "ru": "Пользуйтесь нашими инструментами для приватности и разработки прямо из окна расширения: тестовые карты, надёжные пароли, QR-коды и многое другое всегда под рукой.",
    "zh": "直接在扩展弹窗中使用我们的隐私与开发者工具套件：测试信用卡、安全密码、二维码等，触手可及。"
  },
  "Add to Chrome — It's Free": {
    "es": "Añadir a Chrome — Es gratis",
    "pt": "Adicionar ao Chrome — É grátis",
    "ru": "Добавить в Chrome — бесплатно",
    "zh": "添加到 Chrome — 完全免费"
  },
  "All Systems Operational": {
    "es": "Todos los sistemas operativos",
    "pt": "Todos os sistemas operacionais",
    "ru": "Все системы работают",
    "zh": "所有系统运行正常"
  },
  "All data is randomly generated and entirely fictional. For anonymity, testing, and development purposes only. Not intended for fraud or misuse.": {
    "es": "Todos los datos se generan al azar y son totalmente ficticios. Solo para anonimato, pruebas y desarrollo. No están pensados para fraude ni uso indebido.",
    "pt": "Todos os dados são gerados aleatoriamente e totalmente fictícios. Apenas para anonimato, testes e desenvolvimento. Não se destinam a fraude ou uso indevido.",
    "ru": "Все данные создаются случайно и полностью вымышлены. Только для анонимности, тестирования и разработки. Не предназначены для мошенничества или злоупотреблений.",
    "zh": "所有数据均为随机生成，纯属虚构，仅用于匿名、测试和开发目的，不得用于欺诈或滥用。"
  },
  "All generated data is entirely fictional and randomly produced. For use in testing, development, and online privacy — never for fraudulent activity.": {
    "es": "Todos los datos generados son totalmente ficticios y aleatorios. Para pruebas, desarrollo y privacidad en línea; nunca para actividades fraudulentas.",
    "pt": "Todos os dados gerados são totalmente fictícios e aleatórios. Para testes, desenvolvimento e privacidade online — nunca para atividades fraudulentas.",
    "ru": "Все сгенерированные данные полностью вымышлены и случайны. Для тестирования, разработки и приватности в сети — никогда для мошеннических целей.",
    "zh": "所有生成的数据均为随机虚构，仅用于测试、开发和网络隐私保护，切勿用于任何欺诈活动。"
  },
  "AlternativeTo Approved": {
    "es": "Aprobado por AlternativeTo",
    "pt": "Aprovado pelo AlternativeTo",
    "ru": "Одобрено AlternativeTo",
    "zh": "AlternativeTo 认证"
  },
  "AlternativeTo Listing": {
    "es": "Ficha en AlternativeTo",
    "pt": "Página no AlternativeTo",
    "ru": "Страница на AlternativeTo",
    "zh": "AlternativeTo 页面"
  },
  "Because the note is physically wiped from the JSON disk storage at the exact moment of compilation, it is mathematically impossible for anyone—even us—to recover the text after it has been viewed.": {
    "es": "Como la nota se borra físicamente del almacenamiento JSON en el mismo instante de su lectura, nadie —ni siquiera nosotros— puede recuperar el texto una vez visto.",
    "pt": "Como a nota é apagada fisicamente do armazenamento JSON no exato momento da leitura, ninguém — nem mesmo nós — consegue recuperar o texto depois de visualizado.",
    "ru": "Поскольку заметка физически удаляется из JSON-хранилища в момент прочтения, никто — даже мы — не сможет восстановить её текст после просмотра.",
    "zh": "由于笔记在被读取的瞬间就会从 JSON 磁盘存储中被物理删除，任何人（包括我们）在其被查看后都无法恢复其内容。"
  },
  "Built-in Developer Utilities": {
    "es": "Utilidades para desarrolladores integradas",
    "pt": "Utilitários para desenvolvedores integrados",
    "ru": "Встроенные инструменты разработчика",
    "zh": "内置开发者工具"
  },
  "Burn After Reading": {
    "es": "Se destruye tras leerse",
    "pt": "Destruída após a leitura",
    "ru": "Самоуничтожение после прочтения",
    "zh": "阅后即焚"
  },
  "Card Network": {
    "es": "Red de la tarjeta",
    "pt": "Bandeira do cartão",
    "ru": "Платёжная система",
    "zh": "卡组织"
  },
  "Chrome Extension": {
    "es": "Extensión de Chrome",
    "pt": "Extensão do Chrome",
    "ru": "Расширение для Chrome",
    "zh": "Chrome 扩展"
  },
  "Chrome Web Store": {
    "es": "Chrome Web Store",
    "pt": "Chrome Web Store",
    "ru": "Chrome Web Store",
    "zh": "Chrome 网上应用店"
  },
  "Contact Support": {
    "es": "Contactar con soporte",
    "pt": "Falar com o suporte",
    "ru": "Связаться с поддержкой",
    "zh": "联系支持"
  },
  "Copy All": {
    "es": "Copiar todo",
    "pt": "Copiar tudo",
    "ru": "Копировать всё",
    "zh": "全部复制"
  },
  "Create passwords, secrets, or messages that automatically self-destruct the absolute millisecond they are read. Completely secure, strictly one-time view.": {
    "es": "Crea contraseñas, secretos o mensajes que se autodestruyen en el mismo instante en que se leen. Totalmente seguro y de un solo uso.",
    "pt": "Crie senhas, segredos ou mensagens que se autodestroem no exato instante em que são lidos. Totalmente seguro, de visualização única.",
    "ru": "Создавайте пароли, секреты и сообщения, которые самоуничтожаются в ту же миллисекунду, как их прочитают. Полная безопасность, только один просмотр.",
    "zh": "创建密码、机密或消息，在被读取的瞬间自动销毁。安全可靠，仅可查看一次。"
  },
  "Data Breach": {
    "es": "Filtración de datos",
    "pt": "Vazamento de dados",
    "ru": "Утечка данных",
    "zh": "数据泄露"
  },
  "Checker": {
    "es": "Comprobador",
    "pt": "Verificador",
    "ru": "Проверка",
    "zh": "检查器"
  },
  "Data Breach Checker": {
    "es": "Comprobador de filtraciones de datos",
    "pt": "Verificador de vazamento de dados",
    "ru": "Проверка утечек данных",
    "zh": "数据泄露检查器"
  },
  "Developer Tools": {
    "es": "Herramientas para desarrolladores",
    "pt": "Ferramentas para desenvolvedores",
    "ru": "Инструменты разработчика",
    "zh": "开发者工具"
  },
  "Diff Checker": {
    "es": "Comparador de diferencias",
    "pt": "Comparador de diferenças",
    "ru": "Сравнение текстов",
    "zh": "差异对比"
  },
  "Diff Output (LCS Computed)": {
    "es": "Resultado de la comparación (calculado con LCS)",
    "pt": "Resultado da comparação (calculado com LCS)",
    "ru": "Результат сравнения (вычислено по LCS)",
    "zh": "差异输出（LCS 计算）"
  },
  "Disposable Email Checker": {
    "es": "Comprobador de correo desechable",
    "pt": "Verificador de e-mail descartável",
    "ru": "Проверка одноразовой почты",
    "zh": "一次性邮箱检测"
  },
  "Disposable Email Generator": {
    "es": "Generador de correo desechable",
    "pt": "Gerador de e-mail descartável",
    "ru": "Генератор одноразовой почты",
    "zh": "一次性邮箱生成器"
  },
  "Email Domain Checker": {
    "es": "Comprobador de dominios de correo",
    "pt": "Verificador de domínios de e-mail",
    "ru": "Проверка почтовых доменов",
    "zh": "邮箱域名检查"
  },
  "Encode and decode Base64 text, files, and images instantly. Supports URL-safe mode and Data URL output. 100% client-side — nothing leaves your browser.": {
    "es": "Codifica y decodifica texto, archivos e imágenes en Base64 al instante. Admite modo seguro para URL y salida Data URL. 100 % en el navegador: nada sale de tu equipo.",
    "pt": "Codifique e decodifique texto, arquivos e imagens em Base64 instantaneamente. Suporta modo seguro para URL e saída Data URL. 100% no navegador — nada sai do seu computador.",
    "ru": "Мгновенно кодируйте и декодируйте текст, файлы и изображения в Base64. Поддерживаются URL-безопасный режим и вывод Data URL. Всё работает в браузере — данные не покидают ваше устройство.",
    "zh": "即时对文本、文件和图片进行 Base64 编码与解码，支持 URL 安全模式和 Data URL 输出。完全在浏览器端运行，数据不会离开您的设备。"
  },
  "Encrypted Secure Notes": {
    "es": "Notas seguras cifradas",
    "pt": "Notas seguras criptografadas",
    "ru": "Зашифрованные заметки",
    "zh": "加密安全笔记"
  },
  "End-to-End Encrypted": {
    "es": "Cifrado de extremo a extremo",
    "pt": "Criptografia de ponta a ponta",
    "ru": "Сквозное шифрование",
    "zh": "端到端加密"
  },
  "Epoch Timestamp Converter": {
    "es": "Conversor de marcas de tiempo Epoch",
    "pt": "Conversor de timestamp Epoch",
    "ru": "Конвертер Unix-времени",
    "zh": "Epoch 时间戳转换器"
  },
  "ExtensionLaunch Page": {
    "es": "Página en ExtensionLaunch",
    "pt": "Página no ExtensionLaunch",
    "ru": "Страница на ExtensionLaunch",
    "zh": "ExtensionLaunch 页面"
  },
  "Fake Identity Generator": {
    "es": "Generador de identidades ficticias",
    "pt": "Gerador de identidades fictícias",
    "ru": "Генератор вымышленных личностей",
    "zh": "虚构身份生成器"
  },
  "Featured on": {
    "es": "Destacado en",
    "pt": "Em destaque em",
    "ru": "Нас упоминают на",
    "zh": "收录于"
  },
  "Follow us on": {
    "es": "Síguenos en",
    "pt": "Siga-nos no",
    "ru": "Мы в",
    "zh": "关注我们"
  },
  "For testing only.": {
    "es": "Solo para pruebas.",
    "pt": "Apenas para testes.",
    "ru": "Только для тестов.",
    "zh": "仅供测试使用。"
  },
  "Free Dev Tools": {
    "es": "Herramientas gratuitas para desarrolladores",
    "pt": "Ferramentas gratuitas para desenvolvedores",
    "ru": "Бесплатные инструменты разработчика",
    "zh": "免费开发工具"
  },
  "Free Privacy Tools": {
    "es": "Herramientas de privacidad gratuitas",
    "pt": "Ferramentas de privacidade gratuitas",
    "ru": "Бесплатные инструменты приватности",
    "zh": "免费隐私工具"
  },
  "Free Tools": {
    "es": "Herramientas gratuitas",
    "pt": "Ferramentas gratuitas",
    "ru": "Бесплатные инструменты",
    "zh": "免费工具"
  },
  "Generate Another": {
    "es": "Generar otra",
    "pt": "Gerar outra",
    "ru": "Сгенерировать ещё",
    "zh": "再生成一个"
  },
  "Generate Luhn-valid test credit card numbers for Visa, Mastercard, Amex, Discover, JCB, and Diner's Club — for payment gateway testing only.": {
    "es": "Genera números de tarjeta de prueba válidos según Luhn para Visa, Mastercard, Amex, Discover, JCB y Diners Club, solo para probar pasarelas de pago.",
    "pt": "Gere números de cartão de teste válidos pelo algoritmo de Luhn para Visa, Mastercard, Amex, Discover, JCB e Diners Club — apenas para testar gateways de pagamento.",
    "ru": "Генерируйте тестовые номера карт Visa, Mastercard, Amex, Discover, JCB и Diners Club, проходящие проверку по алгоритму Луна, — только для тестирования платёжных шлюзов.",
    "zh": "为 Visa、Mastercard、Amex、Discover、JCB 和 Diners Club 生成符合 Luhn 校验的测试卡号，仅用于支付网关测试。"
  },
  "Generate QR codes for URLs, text, email, phone, SMS, and Wi-Fi. Customize colors, size, and download as PNG — no registration required.": {
    "es": "Genera códigos QR para URL, texto, correo, teléfono, SMS y Wi-Fi. Personaliza colores y tamaño y descárgalos en PNG, sin registro.",
    "pt": "Gere códigos QR para URLs, texto, e-mail, telefone, SMS e Wi-Fi. Personalize cores e tamanho e baixe em PNG — sem cadastro.",
    "ru": "Создавайте QR-коды для ссылок, текста, почты, телефона, SMS и Wi-Fi. Настраивайте цвета и размер и скачивайте в PNG — без регистрации.",
    "zh": "为网址、文本、邮箱、电话、短信和 Wi-Fi 生成二维码，可自定义颜色与尺寸并下载为 PNG，无需注册。"
  },
  "Generate Random Identity": {
    "es": "Generar identidad aleatoria",
    "pt": "Gerar identidade aleatória",
    "ru": "Сгенерировать случайную личность",
    "zh": "生成随机身份"
  },
  "Generate UUIDs in every version — v1 (time-based), v4 (random), v7 (time-ordered), v5 (name hash), NIL, and Windows-style GUIDs.": {
    "es": "Genera UUID de todas las versiones: v1 (basado en tiempo), v4 (aleatorio), v7 (ordenado por tiempo), v5 (hash de nombre), NIL y GUID al estilo de Windows.",
    "pt": "Gere UUIDs em todas as versões — v1 (baseado em tempo), v4 (aleatório), v7 (ordenado por tempo), v5 (hash de nome), NIL e GUIDs no estilo Windows.",
    "ru": "Генерируйте UUID всех версий: v1 (на основе времени), v4 (случайный), v7 (упорядоченный по времени), v5 (хеш имени), NIL и GUID в стиле Windows.",
    "zh": "生成各版本 UUID：v1（基于时间）、v4（随机）、v7（按时间排序）、v5（名称哈希）、NIL 以及 Windows 风格 GUID。"
  },
  "Generate a complete fictional identity — name, address, phone, and more — for 8 countries. Stay anonymous online.": {
    "es": "Genera una identidad ficticia completa (nombre, dirección, teléfono y más) para 8 países. Mantén tu anonimato en línea.",
    "pt": "Gere uma identidade fictícia completa — nome, endereço, telefone e mais — para 8 países. Permaneça anônimo online.",
    "ru": "Создайте полностью вымышленную личность — имя, адрес, телефон и не только — для 8 стран. Оставайтесь анонимными в сети.",
    "zh": "为 8 个国家生成完整的虚构身份，包括姓名、地址、电话等，让您在网上保持匿名。"
  },
  "Generate secure temporary email addresses instantly from your browser toolbar. Autofill registration forms with one click and keep spam out of your personal life forever.": {
    "es": "Genera direcciones de correo temporales seguras al instante desde la barra del navegador. Rellena formularios de registro con un clic y deja el spam fuera de tu vida personal.",
    "pt": "Gere endereços de e-mail temporários e seguros na hora, direto da barra do navegador. Preencha formulários de cadastro com um clique e mantenha o spam longe da sua vida pessoal.",
    "ru": "Мгновенно создавайте безопасные временные адреса прямо из панели браузера. Заполняйте формы регистрации одним щелчком и оградите личную жизнь от спама.",
    "zh": "直接从浏览器工具栏即时生成安全的临时邮箱地址，一键自动填写注册表单，让垃圾邮件远离您的个人生活。"
  },
  "Generate your address in one click, verify your account, and get back to what matters. No registration required.": {
    "es": "Genera tu dirección con un clic, verifica tu cuenta y vuelve a lo importante. Sin registro.",
    "pt": "Gere seu endereço com um clique, verifique sua conta e volte ao que importa. Sem cadastro.",
    "ru": "Создайте адрес одним щелчком, подтвердите аккаунт и возвращайтесь к важным делам. Регистрация не нужна.",
    "zh": "一键生成地址，验证账户，然后回到真正重要的事情上。无需注册。"
  },
  "How does this tool work?": {
    "es": "¿Cómo funciona esta herramienta?",
    "pt": "Como esta ferramenta funciona?",
    "ru": "Как работает этот инструмент?",
    "zh": "该工具如何工作？"
  },
  "IP Address Lookup": {
    "es": "Consulta de dirección IP",
    "pt": "Consulta de endereço IP",
    "ru": "Определение IP-адреса",
    "zh": "IP 地址查询"
  },
  "Instant Access": {
    "es": "Acceso instantáneo",
    "pt": "Acesso instantâneo",
    "ru": "Мгновенный доступ",
    "zh": "即时访问"
  },
  "Instant Toolbar Inbox": {
    "es": "Bandeja de entrada en la barra",
    "pt": "Caixa de entrada na barra de ferramentas",
    "ru": "Почта в панели браузера",
    "zh": "工具栏即时收件箱"
  },
  "Instantly identify your public IPv4 or IPv6 address, exact geographical location, Internet Service Provider (ISP), and ASN data.": {
    "es": "Identifica al instante tu dirección IPv4 o IPv6 pública, tu ubicación geográfica, tu proveedor de Internet (ISP) y los datos ASN.",
    "pt": "Identifique instantaneamente seu endereço IPv4 ou IPv6 público, localização geográfica, provedor de internet (ISP) e dados de ASN.",
    "ru": "Мгновенно узнайте свой публичный IPv4- или IPv6-адрес, географическое положение, интернет-провайдера (ISP) и данные ASN.",
    "zh": "即时查看您的公网 IPv4 或 IPv6 地址、地理位置、网络服务商 (ISP) 和 ASN 信息。"
  },
  "Is this search recorded?": {
    "es": "¿Se registra esta búsqueda?",
    "pt": "Esta consulta é registrada?",
    "ru": "Сохраняется ли этот запрос?",
    "zh": "此查询会被记录吗？"
  },
  "JSON Formatter": {
    "es": "Formateador JSON",
    "pt": "Formatador JSON",
    "ru": "Форматирование JSON",
    "zh": "JSON 格式化"
  },
  "JWT Decoder": {
    "es": "Decodificador JWT",
    "pt": "Decodificador JWT",
    "ru": "Декодер JWT",
    "zh": "JWT 解码器"
  },
  "Join thousands of smart developers and privacy advocates protecting their personal emails every day.": {
    "es": "Únete a miles de desarrolladores y defensores de la privacidad que protegen su correo personal cada día.",
    "pt": "Junte-se a milhares de desenvolvedores e defensores da privacidade que protegem seus e-mails pessoais todos os dias.",
    "ru": "Присоединяйтесь к тысячам разработчиков и защитников приватности, которые ежедневно берегут свою личную почту.",
    "zh": "加入数千名每天保护个人邮箱的开发者和隐私倡导者。"
  },
  "Luhn-valid test numbers for payment sandbox environments.": {
    "es": "Números de prueba válidos según Luhn para entornos sandbox de pagos.",
    "pt": "Números de teste válidos pelo algoritmo de Luhn para ambientes sandbox de pagamento.",
    "ru": "Тестовые номера по алгоритму Луна для платёжных песочниц.",
    "zh": "适用于支付沙箱环境的 Luhn 校验测试卡号。"
  },
  "Mathematical Privacy": {
    "es": "Privacidad matemática",
    "pt": "Privacidade matemática",
    "ru": "Математическая приватность",
    "zh": "数学级隐私"
  },
  "Modified Text": {
    "es": "Texto modificado",
    "pt": "Texto modificado",
    "ru": "Изменённый текст",
    "zh": "修改后文本"
  },
  "NOT real card numbers": {
    "es": "NO son números de tarjeta reales",
    "pt": "NÃO são números de cartão reais",
    "ru": "НЕ настоящие номера карт",
    "zh": "并非真实卡号"
  },
  "Need an email address right now? Just click the puzzle icon in your Chrome toolbar. Get a live address with a real-time countdown timer without ever opening a new browser tab.": {
    "es": "¿Necesitas un correo ahora mismo? Haz clic en el icono de puzle de la barra de Chrome y obtén una dirección activa con cuenta atrás en tiempo real, sin abrir otra pestaña.",
    "pt": "Precisa de um e-mail agora? Clique no ícone de quebra-cabeça na barra do Chrome e receba um endereço ativo com contagem regressiva em tempo real, sem abrir outra aba.",
    "ru": "Нужен адрес прямо сейчас? Нажмите значок пазла в панели Chrome и получите живой адрес с таймером обратного отсчёта, не открывая новую вкладку.",
    "zh": "现在就需要一个邮箱？只需点击 Chrome 工具栏中的拼图图标，无需新开标签页，即可获得带实时倒计时的有效地址。"
  },
  "No matches found.": {
    "es": "No se encontraron coincidencias.",
    "pt": "Nenhuma correspondência encontrada.",
    "ru": "Совпадений не найдено.",
    "zh": "未找到匹配项。"
  },
  "Official Verifications": {
    "es": "Verificaciones oficiales",
    "pt": "Verificações oficiais",
    "ru": "Официальные подтверждения",
    "zh": "官方认证"
  },
  "Original Text": {
    "es": "Texto original",
    "pt": "Texto original",
    "ru": "Исходный текст",
    "zh": "原始文本"
  },
  "Over billions of accounts have been compromised in various database leaks. When companies you use are hacked, your email, password, and personal information are often sold on the dark web. Checking your email against a known database is the first step in securing your digital identity.": {
    "es": "Miles de millones de cuentas se han visto comprometidas en filtraciones de bases de datos. Cuando hackean a una empresa que usas, tu correo, contraseña y datos personales suelen venderse en la dark web. Comprobar tu correo en una base de datos conocida es el primer paso para proteger tu identidad digital.",
    "pt": "Bilhões de contas já foram comprometidas em vazamentos de bancos de dados. Quando empresas que você usa são hackeadas, seu e-mail, senha e dados pessoais costumam ser vendidos na dark web. Verificar seu e-mail em uma base conhecida é o primeiro passo para proteger sua identidade digital.",
    "ru": "Миллиарды аккаунтов были скомпрометированы при утечках баз данных. Когда взламывают сервисы, которыми вы пользуетесь, ваша почта, пароль и личные данные часто продаются в даркнете. Проверка почты по известной базе — первый шаг к защите цифровой личности.",
    "zh": "数十亿账户曾在各类数据库泄露中受到影响。当您使用的公司被入侵时，您的邮箱、密码和个人信息往往会在暗网上被出售。在已知数据库中检查您的邮箱，是保护数字身份的第一步。"
  },
  "Password Generator": {
    "es": "Generador de contraseñas",
    "pt": "Gerador de senhas",
    "ru": "Генератор паролей",
    "zh": "密码生成器"
  },
  "Privacy Blog & Insights": {
    "es": "Blog de privacidad y análisis",
    "pt": "Blog de privacidade e análises",
    "ru": "Блог о приватности и аналитика",
    "zh": "隐私博客与洞察"
  },
  "Privacy First": {
    "es": "Privacidad ante todo",
    "pt": "Privacidade em primeiro lugar",
    "ru": "Приватность прежде всего",
    "zh": "隐私优先"
  },
  "Privacy Tools": {
    "es": "Herramientas de privacidad",
    "pt": "Ferramentas de privacidade",
    "ru": "Инструменты приватности",
    "zh": "隐私工具"
  },
  "Protected Everywhere.": {
    "es": "Protegida en todas partes.",
    "pt": "Protegida em todo lugar.",
    "ru": "Под защитой везде.",
    "zh": "处处受保护。"
  },
  "QA Automation & API Docs": {
    "es": "Automatización de QA y documentación de la API",
    "pt": "Automação de QA e documentação da API",
    "ru": "QA-автоматизация и документация API",
    "zh": "QA 自动化与 API 文档"
  },
  "QR Code Generator": {
    "es": "Generador de códigos QR",
    "pt": "Gerador de códigos QR",
    "ru": "Генератор QR-кодов",
    "zh": "二维码生成器"
  },
  "Random Identity": {
    "es": "Identidad aleatoria",
    "pt": "Identidade aleatória",
    "ru": "Случайная личность",
    "zh": "随机身份"
  },
  "Ready to reclaim your inbox privacy?": {
    "es": "¿Listo para recuperar la privacidad de tu bandeja de entrada?",
    "pt": "Pronto para recuperar a privacidade da sua caixa de entrada?",
    "ru": "Готовы вернуть приватность своей почте?",
    "zh": "准备好夺回收件箱的隐私了吗？"
  },
  "Regex Tester": {
    "es": "Probador de expresiones regulares",
    "pt": "Testador de regex",
    "ru": "Тестер регулярных выражений",
    "zh": "正则表达式测试器"
  },
  "Regular Expression": {
    "es": "Expresión regular",
    "pt": "Expressão regular",
    "ru": "Регулярное выражение",
    "zh": "正则表达式"
  },
  "SaaSHub Listing": {
    "es": "Ficha en SaaSHub",
    "pt": "Página no SaaSHub",
    "ru": "Страница на SaaSHub",
    "zh": "SaaSHub 页面"
  },
  "Security Against Breaches": {
    "es": "Protección frente a filtraciones",
    "pt": "Proteção contra vazamentos",
    "ru": "Защита от утечек",
    "zh": "防范数据泄露"
  },
  "Smart Signup Autofill": {
    "es": "Autocompletado inteligente de registros",
    "pt": "Preenchimento automático inteligente",
    "ru": "Умное автозаполнение регистрации",
    "zh": "智能注册自动填充"
  },
  "Spam Neutralization": {
    "es": "Neutralización del spam",
    "pt": "Neutralização de spam",
    "ru": "Нейтрализация спама",
    "zh": "消除垃圾邮件"
  },
  "Stop the flood of notification emails and marketing drips. Your temporary inbox expires, and so does the noise.": {
    "es": "Detén la avalancha de notificaciones y correos de marketing. Tu bandeja temporal caduca y el ruido también.",
    "pt": "Pare a enxurrada de e-mails de notificação e marketing. Sua caixa temporária expira, e o ruído também.",
    "ru": "Остановите поток уведомлений и рекламных рассылок. Временный ящик исчезает, а вместе с ним и шум.",
    "zh": "告别铺天盖地的通知和营销邮件。临时收件箱到期后，这些干扰也随之消失。"
  },
  "Test Card Generator": {
    "es": "Generador de tarjetas de prueba",
    "pt": "Gerador de cartões de teste",
    "ru": "Генератор тестовых карт",
    "zh": "测试卡生成器"
  },
  "Test String": {
    "es": "Cadena de prueba",
    "pt": "Texto de teste",
    "ru": "Тестовая строка",
    "zh": "测试字符串"
  },
  "UUID Generator": {
    "es": "Generador de UUID",
    "pt": "Gerador de UUID",
    "ru": "Генератор UUID",
    "zh": "UUID 生成器"
  },
  "UUID Version": {
    "es": "Versión de UUID",
    "pt": "Versão do UUID",
    "ru": "Версия UUID",
    "zh": "UUID 版本"
  },
  "Ultra-fast, privacy-first temporary email generator & free developer tools suite. Engineered for instant anonymity and automated QA testing.": {
    "es": "Generador de correo temporal ultrarrápido y centrado en la privacidad, con herramientas gratuitas para desarrolladores. Diseñado para el anonimato instantáneo y las pruebas de QA automatizadas.",
    "pt": "Gerador de e-mail temporário ultrarrápido e focado em privacidade, com ferramentas gratuitas para desenvolvedores. Criado para anonimato instantâneo e testes de QA automatizados.",
    "ru": "Сверхбыстрый генератор временной почты с упором на приватность и набор бесплатных инструментов для разработчиков. Создан для мгновенной анонимности и автоматизированного QA-тестирования.",
    "zh": "超快速、隐私优先的临时邮箱生成器，附带免费开发者工具套件，专为即时匿名和自动化 QA 测试而设计。"
  },
  "Use Web Version": {
    "es": "Usar la versión web",
    "pt": "Usar a versão web",
    "ru": "Открыть веб-версию",
    "zh": "使用网页版"
  },
  "VALID THRU": {
    "es": "VÁLIDA HASTA",
    "pt": "VÁLIDO ATÉ",
    "ru": "ДЕЙСТВУЕТ ДО",
    "zh": "有效期至"
  },
  "Verify if your personal email address, passwords, or data have been compromised in known security breaches using the largest open-source breach database.": {
    "es": "Comprueba si tu correo, contraseñas o datos se han visto comprometidos en brechas de seguridad conocidas usando la mayor base de datos abierta de filtraciones.",
    "pt": "Verifique se seu e-mail, senhas ou dados foram comprometidos em vazamentos conhecidos usando a maior base de dados aberta de vazamentos.",
    "ru": "Проверьте, не попали ли ваша почта, пароли или данные в известные утечки, с помощью крупнейшей открытой базы утечек.",
    "zh": "使用最大的开源泄露数据库，检查您的邮箱、密码或数据是否已在已知安全事件中泄露。"
  },
  "We do not save the addresses you check or log them in our database. The address does travel to XposedOrNot to be looked up, so check only addresses you are comfortable sending to a third-party breach service. If a breach is found, change the password on the affected site and anywhere you reused it, and turn on two-factor authentication.": {
    "es": "No guardamos las direcciones que compruebas ni las registramos en nuestra base de datos. La dirección sí se envía a XposedOrNot para consultarla, así que comprueba solo direcciones que aceptes enviar a un servicio externo. Si se detecta una filtración, cambia la contraseña en el sitio afectado y en cualquier otro donde la reutilizaras, y activa la verificación en dos pasos.",
    "pt": "Não salvamos nem registramos em nosso banco de dados os endereços que você verifica. O endereço é enviado ao XposedOrNot para a consulta, então verifique apenas endereços que você aceite enviar a um serviço de terceiros. Se houver um vazamento, troque a senha no site afetado e em qualquer lugar onde a reutilizou e ative a autenticação em dois fatores.",
    "ru": "Мы не сохраняем проверяемые адреса и не записываем их в нашу базу данных. Однако адрес передаётся в XposedOrNot для поиска, поэтому проверяйте только те адреса, которые готовы отправить стороннему сервису. Если утечка найдена, смените пароль на затронутом сайте и везде, где вы его повторяли, и включите двухфакторную аутентификацию.",
    "zh": "我们不会保存您检查的地址，也不会将其记录到我们的数据库中。不过该地址会被发送到 XposedOrNot 进行查询，因此请只检查您愿意发送给第三方泄露查询服务的地址。如果发现泄露，请更改受影响网站以及所有重复使用该密码的网站的密码，并开启双重验证。"
  },
  "When the recipient opens your secret link, the server reads the encrypted database file and permanently deletes the record from existence before serving it to the browser.": {
    "es": "Cuando el destinatario abre tu enlace secreto, el servidor lee el archivo cifrado y elimina el registro de forma permanente antes de enviarlo al navegador.",
    "pt": "Quando o destinatário abre seu link secreto, o servidor lê o arquivo criptografado e apaga o registro permanentemente antes de enviá-lo ao navegador.",
    "ru": "Когда получатель открывает вашу секретную ссылку, сервер читает зашифрованную запись и безвозвратно удаляет её, прежде чем отдать браузеру.",
    "zh": "收件人打开您的秘密链接时，服务器会读取加密记录，并在将其发送给浏览器之前将该记录永久删除。"
  },
  "When you submit an address, our server forwards it to XposedOrNot, a public breach database, and returns the names of any breaches that include it. We do not run our own breach database, and the result is only as complete as XposedOrNot's data. A clean result does not guarantee an address was never exposed.": {
    "es": "Al enviar una dirección, nuestro servidor la reenvía a XposedOrNot, una base de datos pública de filtraciones, y devuelve los nombres de las filtraciones que la incluyen. No tenemos una base propia y el resultado solo es tan completo como los datos de XposedOrNot. Un resultado limpio no garantiza que la dirección nunca haya sido expuesta.",
    "pt": "Ao enviar um endereço, nosso servidor o encaminha ao XposedOrNot, uma base pública de vazamentos, e retorna os nomes dos vazamentos que o incluem. Não mantemos uma base própria e o resultado é tão completo quanto os dados do XposedOrNot. Um resultado limpo não garante que o endereço nunca tenha sido exposto.",
    "ru": "Когда вы отправляете адрес, наш сервер передаёт его в XposedOrNot — публичную базу утечек — и возвращает названия утечек, где он встречается. У нас нет собственной базы, и полнота результата зависит от данных XposedOrNot. Чистый результат не гарантирует, что адрес никогда не был раскрыт.",
    "zh": "提交地址后，我们的服务器会将其转发到公共泄露数据库 XposedOrNot，并返回包含该地址的泄露事件名称。我们没有自己的泄露数据库，结果的完整性取决于 XposedOrNot 的数据。结果为空并不保证该地址从未泄露。"
  },
  "Whenever you focus an email field on any website (Netflix, newsletters, free trials), our helper badge pops up so you can fill in a fresh temporary email with a single click.": {
    "es": "Cada vez que enfocas un campo de correo en cualquier web (Netflix, boletines, pruebas gratuitas), aparece nuestra insignia para rellenar un correo temporal nuevo con un solo clic.",
    "pt": "Sempre que você clica em um campo de e-mail em qualquer site (Netflix, newsletters, testes grátis), nosso selo aparece para preencher um e-mail temporário novo com um único clique.",
    "ru": "Когда вы кликаете в поле почты на любом сайте (Netflix, рассылки, пробные периоды), появляется наша кнопка — один щелчок, и подставляется новый временный адрес.",
    "zh": "在任何网站（Netflix、新闻订阅、免费试用）上点击邮箱输入框时，我们的小助手会弹出，一键即可填入全新的临时邮箱。"
  },
  "Why check for Data Breaches?": {
    "es": "¿Por qué comprobar filtraciones de datos?",
    "pt": "Por que verificar vazamentos de dados?",
    "ru": "Зачем проверять утечки данных?",
    "zh": "为什么要检查数据泄露？"
  },
  "XML Sitemap": {
    "es": "Mapa del sitio XML",
    "pt": "Mapa do site XML",
    "ru": "XML-карта сайта",
    "zh": "XML 站点地图"
  },
  "Your Real Inbox,": {
    "es": "Tu bandeja real,",
    "pt": "Sua caixa de entrada real,",
    "ru": "Ваша настоящая почта",
    "zh": "您的真实收件箱，"
  },
  "for future signups.": {
    "es": "para futuros registros.",
    "pt": "para futuros cadastros.",
    "ru": "для будущих регистраций.",
    "zh": "用于今后的注册。"
  },
  "— using for fraud is illegal.": {
    "es": "— usarlos para fraude es ilegal.",
    "pt": "— usá-los para fraude é ilegal.",
    "ru": "— использование для мошенничества незаконно.",
    "zh": "— 用于欺诈属于违法行为。"
  },
  "⚡ Available on Chrome Web Store": {
    "es": "⚡ Disponible en Chrome Web Store",
    "pt": "⚡ Disponível na Chrome Web Store",
    "ru": "⚡ Доступно в Chrome Web Store",
    "zh": "⚡ 已上架 Chrome 网上应用店"
  },
  "✅ 100% Free Forever": {
    "es": "✅ 100 % gratis para siempre",
    "pt": "✅ 100% grátis para sempre",
    "ru": "✅ 100% бесплатно навсегда",
    "zh": "✅ 永久 100% 免费"
  },
  "✅ No Registration Required": {
    "es": "✅ Sin registro",
    "pt": "✅ Sem necessidade de cadastro",
    "ru": "✅ Регистрация не нужна",
    "zh": "✅ 无需注册"
  },
  "🧩 Install DisposeMail Extension Now": {
    "es": "🧩 Instalar la extensión de DisposeMail ahora",
    "pt": "🧩 Instalar a extensão do DisposeMail agora",
    "ru": "🧩 Установить расширение DisposeMail",
    "zh": "🧩 立即安装 DisposeMail 扩展"
  },
  "Official DisposeMail Chrome Extension | Instant Temp Emails": {
    "es": "Extensión oficial de DisposeMail para Chrome | Correos temporales al instante",
    "pt": "Extensão oficial do DisposeMail para Chrome | E-mails temporários instantâneos",
    "ru": "Официальное расширение DisposeMail для Chrome | Мгновенная временная почта",
    "zh": "DisposeMail 官方 Chrome 扩展 | 即时临时邮箱"
  },
  "Protect your inbox from spam in 1 click! Generate temporary email addresses directly from your browser toolbar and auto-fill signup forms on any website.": {
    "es": "¡Protege tu bandeja del spam con un clic! Genera correos temporales desde la barra del navegador y rellena formularios de registro en cualquier web.",
    "pt": "Proteja sua caixa de entrada do spam com um clique! Gere e-mails temporários direto da barra do navegador e preencha formulários em qualquer site.",
    "ru": "Защитите почту от спама одним щелчком! Создавайте временные адреса из панели браузера и автоматически заполняйте формы регистрации на любом сайте.",
    "zh": "一键防御垃圾邮件！直接在浏览器工具栏生成临时邮箱，并在任意网站自动填写注册表单。"
  },
  "IP Address Lookup | What Is My IP? Find IPv4, IPv6 & ISP — DisposeMail": {
    "es": "Consulta de IP | ¿Cuál es mi IP? IPv4, IPv6 e ISP — DisposeMail",
    "pt": "Consulta de IP | Qual é o meu IP? IPv4, IPv6 e ISP — DisposeMail",
    "ru": "Определение IP | Какой у меня IP? IPv4, IPv6 и провайдер — DisposeMail",
    "zh": "IP 地址查询 | 我的 IP 是什么？IPv4、IPv6 与 ISP — DisposeMail"
  },
  "Check what is your public IP address instantly. Our free IP lookup tool detects your IPv4 or IPv6 address, exact city location, country, Internet Service Provider (ISP), ASN, postal code, and timezone. No sign-up, no logs, completely private.": {
    "es": "Descubre tu IP pública al instante. Nuestra herramienta gratuita detecta tu dirección IPv4 o IPv6, ciudad, país, proveedor de Internet (ISP), ASN, código postal y zona horaria. Sin registro ni registros de actividad, totalmente privada.",
    "pt": "Descubra seu IP público na hora. Nossa ferramenta gratuita detecta seu endereço IPv4 ou IPv6, cidade, país, provedor de internet (ISP), ASN, CEP e fuso horário. Sem cadastro e sem registros, totalmente privada.",
    "ru": "Мгновенно узнайте свой публичный IP. Бесплатный инструмент определяет IPv4 или IPv6, город, страну, провайдера (ISP), ASN, почтовый индекс и часовой пояс. Без регистрации и логов, полностью конфиденциально.",
    "zh": "立即查看您的公网 IP 地址。免费工具可检测您的 IPv4 或 IPv6 地址、所在城市、国家、网络服务商 (ISP)、ASN、邮编和时区。无需注册，不留日志，完全私密。"
  },
  "Free IP Address Lookup — What Is My IP? | DisposeMail": {
    "es": "Consulta de IP gratuita — ¿Cuál es mi IP? | DisposeMail",
    "pt": "Consulta de IP gratuita — Qual é o meu IP? | DisposeMail",
    "ru": "Бесплатное определение IP — Какой у меня IP? | DisposeMail",
    "zh": "免费 IP 地址查询 — 我的 IP 是什么？| DisposeMail"
  },
  "Instantly detect your public IPv4/IPv6 address, ISP, ASN, exact geographic location, timezone, and postal code. Free, private, no logs.": {
    "es": "Detecta al instante tu IP pública IPv4/IPv6, ISP, ASN, ubicación, zona horaria y código postal. Gratis, privado y sin registros.",
    "pt": "Detecte na hora seu IP público IPv4/IPv6, ISP, ASN, localização, fuso horário e CEP. Grátis, privado e sem registros.",
    "ru": "Мгновенно определите публичный IPv4/IPv6, провайдера, ASN, местоположение, часовой пояс и почтовый индекс. Бесплатно, конфиденциально, без логов.",
    "zh": "即时检测您的公网 IPv4/IPv6 地址、ISP、ASN、地理位置、时区和邮编。免费、私密、无日志。"
  },
  "Test Credit Card Generator (Visa, AMEX, MC) | DisposeMail": {
    "es": "Generador de tarjetas de crédito de prueba (Visa, AMEX, MC) | DisposeMail",
    "pt": "Gerador de cartões de crédito de teste (Visa, AMEX, MC) | DisposeMail",
    "ru": "Генератор тестовых кредитных карт (Visa, AMEX, MC) | DisposeMail",
    "zh": "测试信用卡生成器（Visa、AMEX、MC）| DisposeMail"
  },
  "Instantly generate Luhn-valid test credit card numbers for Stripe, PayPal, and payment gateway development. 100% free and client-side.": {
    "es": "Genera al instante números de tarjeta de prueba válidos según Luhn para Stripe, PayPal y desarrollo de pasarelas de pago. 100 % gratis y en el navegador.",
    "pt": "Gere na hora números de cartão de teste válidos pelo algoritmo de Luhn para Stripe, PayPal e desenvolvimento de gateways de pagamento. 100% grátis e no navegador.",
    "ru": "Мгновенно создавайте тестовые номера карт по алгоритму Луна для Stripe, PayPal и разработки платёжных шлюзов. Бесплатно и прямо в браузере.",
    "zh": "即时生成符合 Luhn 校验的测试信用卡号，用于 Stripe、PayPal 及支付网关开发。完全免费，在浏览器端运行。"
  },
  "Free QR Code Generator: Create QR Codes for Links and Text": {
    "es": "Generador de códigos QR gratis: crea QR para enlaces y texto",
    "pt": "Gerador de códigos QR grátis: crie QR para links e texto",
    "ru": "Бесплатный генератор QR-кодов: QR для ссылок и текста",
    "zh": "免费二维码生成器：为链接和文本创建二维码"
  },
  "Generate a QR code for a URL, text or an email address and download it as an image. Free, no signup, runs in your browser.": {
    "es": "Genera un código QR para una URL, texto o correo y descárgalo como imagen. Gratis, sin registro y en tu navegador.",
    "pt": "Gere um código QR para uma URL, texto ou e-mail e baixe como imagem. Grátis, sem cadastro, direto no navegador.",
    "ru": "Создайте QR-код для ссылки, текста или адреса почты и скачайте его как изображение. Бесплатно, без регистрации, в браузере.",
    "zh": "为网址、文本或邮箱生成二维码并下载为图片。免费，无需注册，在浏览器中运行。"
  },
  "Base64 Encoder & Decoder: Encode and Decode Text Online": {
    "es": "Codificador y decodificador Base64: convierte texto en línea",
    "pt": "Codificador e decodificador Base64: converta texto online",
    "ru": "Кодировщик и декодер Base64: преобразование текста онлайн",
    "zh": "Base64 编码解码器：在线编码与解码文本"
  },
  "Encode text to Base64 or decode Base64 back to text in your browser. Free, instant, nothing is sent to a server.": {
    "es": "Codifica texto a Base64 o decodifica Base64 a texto en tu navegador. Gratis, instantáneo y sin enviar nada a un servidor.",
    "pt": "Codifique texto em Base64 ou decodifique Base64 de volta em texto no navegador. Grátis, instantâneo e nada é enviado a um servidor.",
    "ru": "Кодируйте текст в Base64 и декодируйте обратно прямо в браузере. Бесплатно, мгновенно, ничего не отправляется на сервер.",
    "zh": "在浏览器中将文本编码为 Base64 或将 Base64 解码为文本。免费、即时，不会向服务器发送任何数据。"
  },
  "UUID Generator: Create Random v4 UUIDs Online": {
    "es": "Generador de UUID: crea UUID v4 aleatorios en línea",
    "pt": "Gerador de UUID: crie UUIDs v4 aleatórios online",
    "ru": "Генератор UUID: случайные UUID v4 онлайн",
    "zh": "UUID 生成器：在线创建随机 v4 UUID"
  },
  "Generate one or many random version 4 UUIDs (GUIDs) and copy them in one click. Free and created locally in your browser.": {
    "es": "Genera uno o varios UUID (GUID) versión 4 aleatorios y cópialos con un clic. Gratis y creados localmente en tu navegador.",
    "pt": "Gere um ou vários UUIDs (GUIDs) versão 4 aleatórios e copie com um clique. Grátis e criados localmente no navegador.",
    "ru": "Создавайте один или несколько случайных UUID (GUID) версии 4 и копируйте одним щелчком. Бесплатно, всё генерируется локально в браузере.",
    "zh": "生成一个或多个随机 v4 UUID（GUID）并一键复制。免费，在浏览器本地生成。"
  },
  "Random Identity Generator — Fake Name, Address & Phone | DisposeMail": {
    "es": "Generador de identidad aleatoria — nombre, dirección y teléfono ficticios | DisposeMail",
    "pt": "Gerador de identidade aleatória — nome, endereço e telefone fictícios | DisposeMail",
    "ru": "Генератор случайной личности — вымышленные имя, адрес и телефон | DisposeMail",
    "zh": "随机身份生成器 — 虚构姓名、地址与电话 | DisposeMail"
  },
  "Generate a complete random identity — fake name, address, phone number, and more for 8 countries (US, UK, Canada, Australia, Germany, France, Pakistan, India). 100% free, no registration.": {
    "es": "Genera una identidad aleatoria completa (nombre, dirección, teléfono y más) para 8 países (EE. UU., Reino Unido, Canadá, Australia, Alemania, Francia, Pakistán e India). 100 % gratis, sin registro.",
    "pt": "Gere uma identidade aleatória completa (nome, endereço, telefone e mais) para 8 países (EUA, Reino Unido, Canadá, Austrália, Alemanha, França, Paquistão e Índia). 100% grátis, sem cadastro.",
    "ru": "Создайте полную случайную личность — вымышленные имя, адрес, телефон и другое — для 8 стран (США, Великобритания, Канада, Австралия, Германия, Франция, Пакистан, Индия). Бесплатно, без регистрации.",
    "zh": "为 8 个国家（美国、英国、加拿大、澳大利亚、德国、法国、巴基斯坦、印度）生成完整的随机身份，包括虚构姓名、地址、电话等。完全免费，无需注册。"
  },
  "Instantly generate a random name, address, phone number, and full profile for 8 countries. 100% client-side, no data stored.": {
    "es": "Genera al instante un nombre, dirección, teléfono y perfil completo aleatorios para 8 países. 100 % en el navegador, sin guardar datos.",
    "pt": "Gere na hora um nome, endereço, telefone e perfil completo aleatórios para 8 países. 100% no navegador, sem armazenar dados.",
    "ru": "Мгновенно создавайте случайные имя, адрес, телефон и полный профиль для 8 стран. Всё в браузере, данные не сохраняются.",
    "zh": "即时为 8 个国家生成随机姓名、地址、电话和完整资料。完全在浏览器端运行，不存储任何数据。"
  },
  "Random Identity Generator | DisposeMail": {
    "es": "Generador de identidad aleatoria | DisposeMail",
    "pt": "Gerador de identidade aleatória | DisposeMail",
    "ru": "Генератор случайной личности | DisposeMail",
    "zh": "随机身份生成器 | DisposeMail"
  },
  "Generate fake names, addresses & phone numbers for 8 countries — free, instant, no registration.": {
    "es": "Genera nombres, direcciones y teléfonos ficticios para 8 países: gratis, instantáneo y sin registro.",
    "pt": "Gere nomes, endereços e telefones fictícios para 8 países — grátis, instantâneo e sem cadastro.",
    "ru": "Создавайте вымышленные имена, адреса и телефоны для 8 стран — бесплатно, мгновенно, без регистрации.",
    "zh": "为 8 个国家生成虚构姓名、地址和电话 — 免费、即时、无需注册。"
  },
  "Email DNS & MX Lookup: Check Email Hosting for Any Domain": {
    "es": "Consulta DNS y MX de correo: comprueba el alojamiento de correo de cualquier dominio",
    "pt": "Consulta DNS e MX de e-mail: veja a hospedagem de e-mail de qualquer domínio",
    "ru": "DNS и MX для почты: узнайте, где хостится почта любого домена",
    "zh": "邮箱 DNS 与 MX 查询：查看任意域名的邮件托管服务"
  },
  "Instantly query all DNS records for any domain. Check MX records (mail servers), A/AAAA IP addresses, and TXT records including SPF and DMARC policies. Free, live DNS verification tool — no signup needed.": {
    "es": "Consulta al instante todos los registros DNS de cualquier dominio: MX (servidores de correo), direcciones A/AAAA y registros TXT, incluidas las políticas SPF y DMARC. Herramienta gratuita y en vivo, sin registro.",
    "pt": "Consulte na hora todos os registros DNS de qualquer domínio: MX (servidores de e-mail), endereços A/AAAA e registros TXT, incluindo políticas SPF e DMARC. Ferramenta gratuita e ao vivo, sem cadastro.",
    "ru": "Мгновенно запрашивайте все DNS-записи любого домена: MX (почтовые серверы), A/AAAA и TXT, включая политики SPF и DMARC. Бесплатный инструмент в реальном времени, без регистрации.",
    "zh": "即时查询任意域名的全部 DNS 记录：MX（邮件服务器）、A/AAAA 地址以及包含 SPF 和 DMARC 策略的 TXT 记录。免费实时查询，无需注册。"
  },
  "Email DNS & MX Lookup | DisposeMail": {
    "es": "Consulta DNS y MX de correo | DisposeMail",
    "pt": "Consulta DNS e MX de e-mail | DisposeMail",
    "ru": "DNS и MX для почты | DisposeMail",
    "zh": "邮箱 DNS 与 MX 查询 | DisposeMail"
  },
  "Lookup MX records (email servers), A/AAAA IP addresses, and TXT records (SPF, DMARC) for any domain. Live, private, client-side DNS queries.": {
    "es": "Consulta registros MX (servidores de correo), direcciones A/AAAA y registros TXT (SPF, DMARC) de cualquier dominio. Consultas DNS en vivo, privadas y desde el navegador.",
    "pt": "Consulte registros MX (servidores de e-mail), endereços A/AAAA e registros TXT (SPF, DMARC) de qualquer domínio. Consultas DNS ao vivo, privadas e no navegador.",
    "ru": "Запрашивайте MX (почтовые серверы), A/AAAA и TXT (SPF, DMARC) для любого домена. DNS-запросы в реальном времени, конфиденциально, в браузере.",
    "zh": "查询任意域名的 MX（邮件服务器）、A/AAAA 地址和 TXT（SPF、DMARC）记录。实时、私密、在浏览器端发起 DNS 查询。"
  },
  "Enter a valid email address or domain, for example name@example.com.": {
    "es": "Introduce un correo o dominio válido, por ejemplo nombre@ejemplo.com.",
    "pt": "Informe um e-mail ou domínio válido, por exemplo nome@exemplo.com.",
    "ru": "Введите корректный адрес почты или домен, например name@example.com.",
    "zh": "请输入有效的邮箱地址或域名，例如 name@example.com。"
  },
  "This domain does not exist": {
    "es": "Este dominio no existe",
    "pt": "Este domínio não existe",
    "ru": "Такого домена не существует",
    "zh": "该域名不存在"
  },
  "Known disposable email provider": {
    "es": "Proveedor de correo desechable conocido",
    "pt": "Provedor de e-mail descartável conhecido",
    "ru": "Известный сервис одноразовой почты",
    "zh": "已知的一次性邮箱服务商"
  },
  "This is a DisposeMail domain (disposable)": {
    "es": "Este es un dominio de DisposeMail (desechable)",
    "pt": "Este é um domínio do DisposeMail (descartável)",
    "ru": "Это домен DisposeMail (одноразовый)",
    "zh": "这是 DisposeMail 的域名（一次性）"
  },
  "Not on our list of known disposable domains": {
    "es": "No está en nuestra lista de dominios desechables conocidos",
    "pt": "Não está na nossa lista de domínios descartáveis conhecidos",
    "ru": "Нет в нашем списке известных одноразовых доменов",
    "zh": "不在我们的已知一次性域名列表中"
  },
  "name@example.com or example.com": {
    "es": "nombre@ejemplo.com o ejemplo.com",
    "pt": "nome@exemplo.com ou exemplo.com",
    "ru": "name@example.com или example.com",
    "zh": "name@example.com 或 example.com"
  },
  "Email address or domain": {
    "es": "Correo o dominio",
    "pt": "E-mail ou domínio",
    "ru": "Адрес почты или домен",
    "zh": "邮箱地址或域名"
  },
  "Check": {
    "es": "Comprobar",
    "pt": "Verificar",
    "ru": "Проверить",
    "zh": "检查"
  },
  "Checking…": {
    "es": "Comprobando…",
    "pt": "Verificando…",
    "ru": "Проверяем…",
    "zh": "检查中…"
  },
  "Domain:": {
    "es": "Dominio:",
    "pt": "Domínio:",
    "ru": "Домен:",
    "zh": "域名："
  },
  "Mail servers (MX):": {
    "es": "Servidores de correo (MX):",
    "pt": "Servidores de e-mail (MX):",
    "ru": "Почтовые серверы (MX):",
    "zh": "邮件服务器 (MX)："
  },
  "lookup failed, try again": {
    "es": "la consulta falló, inténtalo de nuevo",
    "pt": "a consulta falhou, tente novamente",
    "ru": "запрос не удался, попробуйте ещё раз",
    "zh": "查询失败，请重试"
  },
  "none found, so this domain cannot normally receive email": {
    "es": "no se encontró ninguno, por lo que este dominio normalmente no puede recibir correo",
    "pt": "nenhum encontrado, então este domínio normalmente não recebe e-mails",
    "ru": "не найдено, поэтому домен, как правило, не может принимать почту",
    "zh": "未找到，因此该域名通常无法接收邮件"
  },
  "This is not proof the domain is permanent. Our list covers well-known providers only, and new disposable domains appear every day.": {
    "es": "Esto no prueba que el dominio sea permanente. Nuestra lista solo incluye proveedores conocidos y cada día aparecen nuevos dominios desechables.",
    "pt": "Isso não prova que o domínio seja permanente. Nossa lista cobre apenas provedores conhecidos e novos domínios descartáveis surgem todos os dias.",
    "ru": "Это не доказывает, что домен постоянный. Наш список охватывает только известные сервисы, а новые одноразовые домены появляются каждый день.",
    "zh": "这并不能证明该域名是长期存在的。我们的列表只涵盖知名服务商，而新的一次性域名每天都在出现。"
  },
  "Paste an email address or domain to see whether it belongs to a known disposable email provider and whether it has mail servers.": {
    "es": "Pega un correo o dominio para ver si pertenece a un proveedor de correo desechable conocido y si tiene servidores de correo.",
    "pt": "Cole um e-mail ou domínio para ver se pertence a um provedor de e-mail descartável conhecido e se tem servidores de e-mail.",
    "ru": "Вставьте адрес почты или домен, чтобы узнать, относится ли он к известным одноразовым сервисам и есть ли у него почтовые серверы.",
    "zh": "粘贴邮箱地址或域名，查看它是否属于已知的一次性邮箱服务商，以及是否配置了邮件服务器。"
  },
  "How the check works": {
    "es": "Cómo funciona la comprobación",
    "pt": "Como a verificação funciona",
    "ru": "Как работает проверка",
    "zh": "检测原理"
  },
  "Two things are checked in your browser. First, the domain is compared with a list of well-known disposable email providers that we maintain by hand, plus the domains DisposeMail itself uses. Second, a DNS query looks up the domain's MX records, which say whether it is set up to receive email. The lookup goes to Cloudflare's public DNS service; we do not store what you enter.": {
    "es": "En tu navegador se comprueban dos cosas. Primero, el dominio se compara con una lista de proveedores de correo desechable conocidos que mantenemos a mano, además de los dominios que usa DisposeMail. Segundo, una consulta DNS busca los registros MX del dominio, que indican si está configurado para recibir correo. La consulta va al servicio DNS público de Cloudflare; no guardamos lo que introduces.",
    "pt": "Duas coisas são verificadas no seu navegador. Primeiro, o domínio é comparado com uma lista de provedores de e-mail descartável conhecidos que mantemos manualmente, mais os domínios usados pelo próprio DisposeMail. Segundo, uma consulta DNS busca os registros MX do domínio, que indicam se ele está configurado para receber e-mails. A consulta vai ao serviço DNS público da Cloudflare; não armazenamos o que você digita.",
    "ru": "В вашем браузере выполняются две проверки. Сначала домен сравнивается со списком известных сервисов одноразовой почты, который мы ведём вручную, и доменами самого DisposeMail. Затем DNS-запрос получает MX-записи домена, которые показывают, настроен ли он на приём почты. Запрос идёт в публичный DNS-сервис Cloudflare; введённые данные мы не сохраняем.",
    "zh": "检测在您的浏览器中分两步进行。首先，将域名与我们手动维护的知名一次性邮箱服务商列表以及 DisposeMail 自身使用的域名进行比对。其次，通过 DNS 查询获取该域名的 MX 记录，以判断其是否配置为接收邮件。查询会发送到 Cloudflare 的公共 DNS 服务，我们不会存储您输入的内容。"
  },
  "What the result does and does not tell you": {
    "es": "Qué te dice (y qué no) el resultado",
    "pt": "O que o resultado diz (e o que não diz)",
    "ru": "О чём говорит результат, а о чём — нет",
    "zh": "结果能说明什么，不能说明什么"
  },
  "Listed: the domain is a known disposable provider, so addresses on it are usually short-lived.": {
    "es": "En la lista: el dominio es un proveedor desechable conocido, así que sus direcciones suelen durar poco.",
    "pt": "Na lista: o domínio é um provedor descartável conhecido, então seus endereços costumam durar pouco.",
    "ru": "В списке: домен — известный одноразовый сервис, поэтому адреса на нём обычно недолговечны.",
    "zh": "在列表中：该域名是已知的一次性服务商，其地址通常存续时间很短。"
  },
  "Not listed: only means we do not have it on our list. Thousands of disposable domains exist and new ones appear daily, so this is not a guarantee.": {
    "es": "No está en la lista: solo significa que no lo tenemos registrado. Existen miles de dominios desechables y aparecen nuevos cada día, así que no es una garantía.",
    "pt": "Fora da lista: significa apenas que não o temos registrado. Existem milhares de domínios descartáveis e novos surgem diariamente, então isso não é garantia.",
    "ru": "Нет в списке: это лишь значит, что у нас его нет. Существуют тысячи одноразовых доменов, и новые появляются ежедневно, так что это не гарантия.",
    "zh": "不在列表中：仅表示我们的列表里没有它。一次性域名有成千上万个，每天还会出现新的，因此这并非保证。"
  },
  "No MX records: the domain normally cannot receive email, which is useful when you are validating signups.": {
    "es": "Sin registros MX: el dominio normalmente no puede recibir correo, lo que es útil al validar registros.",
    "pt": "Sem registros MX: o domínio normalmente não recebe e-mails, o que é útil ao validar cadastros.",
    "ru": "Нет MX-записей: домен, как правило, не может принимать почту, что полезно при проверке регистраций.",
    "zh": "无 MX 记录：该域名通常无法接收邮件，这在验证注册信息时很有用。"
  },
  "A top-level domain such as .xyz says nothing by itself. Plenty of legitimate businesses use it.": {
    "es": "Un dominio de nivel superior como .xyz no dice nada por sí solo. Muchas empresas legítimas lo usan.",
    "pt": "Um domínio de nível superior como .xyz não diz nada por si só. Muitas empresas legítimas o usam.",
    "ru": "Доменная зона вроде .xyz сама по себе ни о чём не говорит. Ею пользуются многие добросовестные компании.",
    "zh": "像 .xyz 这样的顶级域名本身说明不了什么，许多正规企业也在使用。"
  },
  "For developers: handling disposable addresses": {
    "es": "Para desarrolladores: cómo tratar las direcciones desechables",
    "pt": "Para desenvolvedores: como lidar com endereços descartáveis",
    "ru": "Для разработчиков: как обращаться с одноразовыми адресами",
    "zh": "给开发者：如何处理一次性邮箱地址"
  },
  "If you run a signup form, decide what disposable addresses mean for your service before you block them. Blocking can turn away privacy-conscious users, while allowing them can increase abuse and fake accounts. A reasonable middle ground is to allow them but require email confirmation, rate-limit signups, and treat the account as lower trust. Whatever you choose, verify the address by sending a confirmation message rather than relying on a list alone.": {
    "es": "Si gestionas un formulario de registro, decide qué significan las direcciones desechables para tu servicio antes de bloquearlas. Bloquearlas puede alejar a usuarios que cuidan su privacidad, y permitirlas puede aumentar el abuso y las cuentas falsas. Un término medio razonable es permitirlas pero exigir confirmación por correo, limitar la frecuencia de registros y tratar la cuenta con menor confianza. Elijas lo que elijas, verifica la dirección enviando un mensaje de confirmación en lugar de fiarte solo de una lista.",
    "pt": "Se você mantém um formulário de cadastro, decida o que endereços descartáveis significam para o seu serviço antes de bloqueá-los. Bloquear pode afastar usuários preocupados com privacidade, enquanto permitir pode aumentar abusos e contas falsas. Um meio-termo razoável é permiti-los, mas exigir confirmação por e-mail, limitar a frequência de cadastros e tratar a conta com menor confiança. Seja qual for a escolha, verifique o endereço enviando uma mensagem de confirmação em vez de depender só de uma lista.",
    "ru": "Если у вас есть форма регистрации, решите, как относиться к одноразовым адресам, прежде чем блокировать их. Блокировка может отпугнуть пользователей, заботящихся о приватности, а разрешение — увеличить число злоупотреблений и фейковых аккаунтов. Разумный компромисс — разрешить, но требовать подтверждение по почте, ограничивать частоту регистраций и считать такой аккаунт менее доверенным. Что бы вы ни выбрали, проверяйте адрес отправкой письма с подтверждением, а не полагайтесь только на список.",
    "zh": "如果您运营注册表单，请在屏蔽之前先想清楚一次性邮箱对您的服务意味着什么。屏蔽可能会拒绝注重隐私的用户，而放行则可能增加滥用和虚假账号。一个合理的折中办法是允许使用，但要求邮件确认、限制注册频率，并将这类账号视为较低信任度。无论如何选择，都应通过发送确认邮件来验证地址，而不是只依赖列表。"
  },
  "Email DNS and MX lookup": {
    "es": "Consulta DNS y MX de correo",
    "pt": "Consulta DNS e MX de e-mail",
    "ru": "DNS и MX для почты",
    "zh": "邮箱 DNS 与 MX 查询"
  },
  "Get a temporary address": {
    "es": "Obtener un correo temporal",
    "pt": "Obter um e-mail temporário",
    "ru": "Получить временный адрес",
    "zh": "获取临时邮箱"
  },
  "Providers on our list": {
    "es": "Proveedores de nuestra lista",
    "pt": "Provedores na nossa lista",
    "ru": "Сервисы в нашем списке",
    "zh": "列表中的服务商"
  },
  "Email DNS & MX Lookup": {
    "es": "Consulta DNS y MX de correo",
    "pt": "Consulta DNS e MX de e-mail",
    "ru": "DNS и MX для почты",
    "zh": "邮箱 DNS 与 MX 查询"
  },
  "Instantly check MX mail servers, A/AAAA server IPs, and TXT records (SPF & DMARC) for any domain — live, private, and completely free.": {
    "es": "Comprueba al instante los servidores de correo MX, las IP A/AAAA y los registros TXT (SPF y DMARC) de cualquier dominio: en vivo, privado y totalmente gratis.",
    "pt": "Verifique na hora os servidores de e-mail MX, os IPs A/AAAA e os registros TXT (SPF e DMARC) de qualquer domínio — ao vivo, privado e totalmente grátis.",
    "ru": "Мгновенно проверяйте почтовые серверы MX, IP-адреса A/AAAA и TXT-записи (SPF и DMARC) любого домена — в реальном времени, конфиденциально и бесплатно.",
    "zh": "即时查看任意域名的 MX 邮件服务器、A/AAAA 服务器 IP 以及 TXT 记录（SPF 和 DMARC）——实时、私密、完全免费。"
  },
  "What does an email DNS check show?": {
    "es": "¿Qué muestra una comprobación DNS de correo?",
    "pt": "O que uma verificação DNS de e-mail mostra?",
    "ru": "Что показывает DNS-проверка почты?",
    "zh": "邮箱 DNS 检查会显示什么？"
  },
  "Every domain that receives email publishes DNS records that say which servers handle its mail. This tool looks those records up so you can see where a domain's email is hosted and whether it is set up correctly.": {
    "es": "Todo dominio que recibe correo publica registros DNS que indican qué servidores gestionan su correo. Esta herramienta los consulta para que veas dónde está alojado el correo de un dominio y si está bien configurado.",
    "pt": "Todo domínio que recebe e-mails publica registros DNS que indicam quais servidores cuidam do seu e-mail. Esta ferramenta consulta esses registros para você ver onde o e-mail de um domínio está hospedado e se está bem configurado.",
    "ru": "Каждый домен, принимающий почту, публикует DNS-записи с указанием серверов, которые её обрабатывают. Инструмент запрашивает эти записи, чтобы вы увидели, где размещена почта домена и правильно ли она настроена.",
    "zh": "每个接收邮件的域名都会发布 DNS 记录，指明由哪些服务器处理其邮件。本工具会查询这些记录，让您了解域名的邮件托管在哪里，以及配置是否正确。"
  },
  "MX records: who hosts the email": {
    "es": "Registros MX: quién aloja el correo",
    "pt": "Registros MX: quem hospeda o e-mail",
    "ru": "MX-записи: кто хостит почту",
    "zh": "MX 记录：谁在托管邮件"
  },
  "MX (mail exchanger) records name the servers that accept mail for a domain. If the MX records point to Google, Microsoft 365 or Zoho, that is the email host. If a domain has no MX records, it normally cannot receive email at all, which is the first thing to check when messages bounce.": {
    "es": "Los registros MX (mail exchanger) indican los servidores que aceptan el correo de un dominio. Si apuntan a Google, Microsoft 365 o Zoho, ese es el proveedor de correo. Si un dominio no tiene registros MX, normalmente no puede recibir correo, y es lo primero que conviene revisar cuando los mensajes rebotan.",
    "pt": "Os registros MX (mail exchanger) indicam os servidores que aceitam e-mails de um domínio. Se apontam para Google, Microsoft 365 ou Zoho, esse é o provedor de e-mail. Se um domínio não tem registros MX, normalmente não consegue receber e-mails, e essa é a primeira coisa a verificar quando as mensagens voltam.",
    "ru": "MX-записи (mail exchanger) указывают серверы, принимающие почту домена. Если они ведут на Google, Microsoft 365 или Zoho — это и есть почтовый хостинг. Если у домена нет MX-записей, он, как правило, вообще не может принимать почту — это первое, что стоит проверить при возврате писем.",
    "zh": "MX（邮件交换）记录指明接收某个域名邮件的服务器。如果 MX 记录指向 Google、Microsoft 365 或 Zoho，那就是它的邮件托管方。如果域名没有 MX 记录，通常根本无法接收邮件，这也是邮件被退回时首先要检查的地方。"
  },
  "SPF and DMARC: who may send as the domain": {
    "es": "SPF y DMARC: quién puede enviar en nombre del dominio",
    "pt": "SPF e DMARC: quem pode enviar em nome do domínio",
    "ru": "SPF и DMARC: кто может отправлять от имени домена",
    "zh": "SPF 与 DMARC：谁可以以该域名发信"
  },
  "SPF and DMARC are TXT records. SPF lists the servers allowed to send mail for the domain, and DMARC tells receivers what to do with messages that fail the check. Missing or loose records make spoofing and spam-folder delivery more likely.": {
    "es": "SPF y DMARC son registros TXT. SPF enumera los servidores autorizados a enviar correo del dominio y DMARC indica a los receptores qué hacer con los mensajes que no pasan la comprobación. Si faltan o son laxos, aumentan la suplantación y los envíos a spam.",
    "pt": "SPF e DMARC são registros TXT. O SPF lista os servidores autorizados a enviar e-mails do domínio e o DMARC diz aos receptores o que fazer com mensagens que falham na verificação. Registros ausentes ou frouxos aumentam a chance de falsificação e de cair no spam.",
    "ru": "SPF и DMARC — это TXT-записи. SPF перечисляет серверы, которым разрешено отправлять почту от имени домена, а DMARC сообщает получателям, что делать с письмами, не прошедшими проверку. Отсутствие или слабая настройка записей повышает риск подделки и попадания в спам.",
    "zh": "SPF 和 DMARC 都是 TXT 记录。SPF 列出允许以该域名发信的服务器，DMARC 则告诉收件方如何处理未通过校验的邮件。记录缺失或过于宽松，会增加被仿冒以及邮件进入垃圾箱的可能。"
  },
  "Common uses": {
    "es": "Usos habituales",
    "pt": "Usos comuns",
    "ru": "Типичные сценарии",
    "zh": "常见用途"
  },
  "Finding out which provider hosts a company's email before you migrate or integrate.": {
    "es": "Saber qué proveedor aloja el correo de una empresa antes de migrar o integrar.",
    "pt": "Descobrir qual provedor hospeda o e-mail de uma empresa antes de migrar ou integrar.",
    "ru": "Узнать, какой провайдер хостит почту компании, перед миграцией или интеграцией.",
    "zh": "在迁移或集成之前，查明某家公司的邮件由哪家服务商托管。"
  },
  "Debugging why mail to a domain bounces or lands in spam.": {
    "es": "Depurar por qué el correo a un dominio rebota o acaba en spam.",
    "pt": "Diagnosticar por que e-mails para um domínio voltam ou caem no spam.",
    "ru": "Разобраться, почему письма на домен возвращаются или попадают в спам.",
    "zh": "排查发往某域名的邮件为何被退回或进入垃圾箱。"
  },
  "Checking that a domain you are about to use for email has MX, SPF and DMARC configured.": {
    "es": "Comprobar que un dominio que vas a usar para correo tiene MX, SPF y DMARC configurados.",
    "pt": "Verificar se um domínio que você vai usar para e-mail tem MX, SPF e DMARC configurados.",
    "ru": "Проверить, что у домена, который вы собираетесь использовать для почты, настроены MX, SPF и DMARC.",
    "zh": "检查您准备用于邮件的域名是否已配置 MX、SPF 和 DMARC。"
  },
  "Verifying a new domain's DNS changes have propagated.": {
    "es": "Verificar que los cambios DNS de un dominio nuevo ya se han propagado.",
    "pt": "Verificar se as alterações de DNS de um domínio novo já propagaram.",
    "ru": "Убедиться, что DNS-изменения нового домена распространились.",
    "zh": "确认新域名的 DNS 变更已经生效。"
  },
  "Looking for a quick inbox rather than DNS data?": {
    "es": "¿Buscas una bandeja rápida en lugar de datos DNS?",
    "pt": "Procura uma caixa de entrada rápida em vez de dados DNS?",
    "ru": "Нужен быстрый ящик, а не DNS-данные?",
    "zh": "想要的是一个快速收件箱而不是 DNS 数据？"
  },
  "Generate a free temporary email address": {
    "es": "Genera un correo temporal gratis",
    "pt": "Gere um e-mail temporário grátis",
    "ru": "Создайте бесплатный временный адрес",
    "zh": "生成免费临时邮箱"
  },
  "How do you verify a JWT?": {
    "es": "¿Cómo se verifica un JWT?",
    "pt": "Como verificar um JWT?",
    "ru": "Как проверить JWT?",
    "zh": "如何验证 JWT？"
  },
  "Decoding and verifying are different. A JWT has three Base64URL parts: header, payload and signature. Anyone can decode the first two, which is what this tool does in your browser. Verifying means recomputing the signature with the right key and comparing it to the one in the token.": {
    "es": "Decodificar y verificar son cosas distintas. Un JWT tiene tres partes en Base64URL: cabecera, carga útil y firma. Cualquiera puede decodificar las dos primeras, que es lo que hace esta herramienta en tu navegador. Verificar es volver a calcular la firma con la clave correcta y compararla con la del token.",
    "pt": "Decodificar e verificar são coisas diferentes. Um JWT tem três partes em Base64URL: cabeçalho, payload e assinatura. Qualquer um pode decodificar as duas primeiras, que é o que esta ferramenta faz no seu navegador. Verificar significa recalcular a assinatura com a chave correta e compará-la com a do token.",
    "ru": "Декодирование и проверка — разные вещи. JWT состоит из трёх частей Base64URL: заголовка, полезной нагрузки и подписи. Первые две может декодировать кто угодно — именно это делает инструмент в вашем браузере. Проверка означает пересчёт подписи с правильным ключом и сравнение с подписью в токене.",
    "zh": "解码与验证是两回事。JWT 由三个 Base64URL 部分组成：头部、载荷和签名。任何人都能解码前两部分，本工具就是在您的浏览器中完成这一步。验证则是用正确的密钥重新计算签名，并与令牌中的签名进行比对。"
  },
  "Steps to verify a token": {
    "es": "Pasos para verificar un token",
    "pt": "Passos para verificar um token",
    "ru": "Шаги проверки токена",
    "zh": "验证令牌的步骤"
  },
  "Read the alg header and accept only the algorithm you expect (never none).": {
    "es": "Lee el encabezado alg y acepta solo el algoritmo que esperas (nunca none).",
    "pt": "Leia o cabeçalho alg e aceite apenas o algoritmo esperado (nunca none).",
    "ru": "Прочитайте заголовок alg и принимайте только ожидаемый алгоритм (никогда none).",
    "zh": "读取 alg 头部，只接受您预期的算法（绝不接受 none）。"
  },
  "Verify the signature: with the shared secret for HS256, or the issuer's public key (often from its JWKS endpoint) for RS256 or ES256.": {
    "es": "Verifica la firma: con el secreto compartido para HS256, o con la clave pública del emisor (a menudo desde su endpoint JWKS) para RS256 o ES256.",
    "pt": "Verifique a assinatura: com o segredo compartilhado para HS256, ou com a chave pública do emissor (muitas vezes do endpoint JWKS) para RS256 ou ES256.",
    "ru": "Проверьте подпись: общим секретом для HS256 или открытым ключом издателя (часто из его JWKS-эндпоинта) для RS256 или ES256.",
    "zh": "验证签名：HS256 使用共享密钥，RS256 或 ES256 使用签发方的公钥（通常来自其 JWKS 端点）。"
  },
  "Check exp and nbf so expired or not-yet-valid tokens are rejected.": {
    "es": "Comprueba exp y nbf para rechazar tokens caducados o aún no válidos.",
    "pt": "Verifique exp e nbf para rejeitar tokens expirados ou ainda não válidos.",
    "ru": "Проверьте exp и nbf, чтобы отклонять просроченные и ещё не действующие токены.",
    "zh": "检查 exp 和 nbf，拒绝已过期或尚未生效的令牌。"
  },
  "Check iss and aud match your issuer and your application.": {
    "es": "Comprueba que iss y aud coinciden con tu emisor y tu aplicación.",
    "pt": "Confira se iss e aud correspondem ao seu emissor e à sua aplicação.",
    "ru": "Убедитесь, что iss и aud соответствуют вашему издателю и приложению.",
    "zh": "确认 iss 和 aud 与您的签发方和应用一致。"
  },
  "Do verification on your server with a maintained library, not by trusting what a decoded payload says. Avoid pasting production tokens into websites. This page decodes locally and does not send your token anywhere, but a token you have shared is best treated as compromised and rotated.": {
    "es": "Haz la verificación en tu servidor con una biblioteca mantenida, no confiando en lo que dice un payload decodificado. Evita pegar tokens de producción en sitios web. Esta página decodifica en local y no envía tu token a ninguna parte, pero un token que has compartido conviene considerarlo comprometido y rotarlo.",
    "pt": "Faça a verificação no seu servidor com uma biblioteca mantida, não confiando no que um payload decodificado diz. Evite colar tokens de produção em sites. Esta página decodifica localmente e não envia seu token a lugar nenhum, mas um token que você compartilhou deve ser tratado como comprometido e rotacionado.",
    "ru": "Проверку выполняйте на сервере с помощью поддерживаемой библиотеки, а не доверяя содержимому декодированной нагрузки. Не вставляйте боевые токены на сайты. Эта страница декодирует локально и никуда не отправляет токен, но токен, которым вы поделились, лучше считать скомпрометированным и заменить.",
    "zh": "请在服务器端使用维护良好的库进行验证，而不是相信解码后的载荷内容。避免把生产环境的令牌粘贴到网站上。本页面在本地解码，不会把您的令牌发送到任何地方，但一旦令牌被分享出去，最好视其为已泄露并更换。"
  },
  "What is a throwaway email address?": {
    "es": "¿Qué es un correo desechable?",
    "pt": "O que é um e-mail descartável?",
    "ru": "Что такое одноразовый адрес электронной почты?",
    "zh": "什么是一次性邮箱地址？"
  },
  "A throwaway (disposable or temporary) email address is an inbox you can use without signing up and then discard. DisposeMail creates one the moment you open the page. Anything sent to it appears here in real time, including attachments, and the address and its messages are deleted automatically after one hour.": {
    "es": "Un correo desechable (o temporal) es una bandeja que puedes usar sin registrarte y luego descartar. DisposeMail crea una en cuanto abres la página. Todo lo que se envíe aparece aquí en tiempo real, adjuntos incluidos, y la dirección y sus mensajes se eliminan automáticamente al cabo de una hora.",
    "pt": "Um e-mail descartável (ou temporário) é uma caixa de entrada que você usa sem se cadastrar e depois descarta. O DisposeMail cria uma assim que você abre a página. Tudo o que for enviado aparece aqui em tempo real, inclusive anexos, e o endereço e suas mensagens são apagados automaticamente após uma hora.",
    "ru": "Одноразовый (временный) адрес — это ящик, которым можно пользоваться без регистрации, а потом выбросить. DisposeMail создаёт его, как только вы открываете страницу. Всё, что на него приходит, появляется здесь в реальном времени, включая вложения, а адрес и письма автоматически удаляются через час.",
    "zh": "一次性（临时）邮箱是无需注册即可使用、用完即弃的收件箱。打开页面的瞬间，DisposeMail 就会为您创建一个。发到该地址的邮件（包括附件）会实时显示在这里，地址及其邮件会在一小时后自动删除。"
  },
  "People use a throwaway address to keep their real inbox out of marketing lists, to download a one-off file, to receive a single verification code, or to test a signup flow they are building. It is receive-only, so you cannot send mail from it, and it cannot be recovered after it expires. Do not use it for accounts you will need later, such as banking or work.": {
    "es": "Se usa un correo desechable para mantener el correo real fuera de listas de marketing, descargar un archivo puntual, recibir un único código de verificación o probar un flujo de registro en desarrollo. Es solo de recepción, así que no puedes enviar correo desde él, y no se puede recuperar tras caducar. No lo uses para cuentas que necesitarás más adelante, como las bancarias o de trabajo.",
    "pt": "As pessoas usam um endereço descartável para manter o e-mail real fora de listas de marketing, baixar um arquivo avulso, receber um único código de verificação ou testar um fluxo de cadastro em desenvolvimento. Ele só recebe, então você não pode enviar e-mails dele, e não é possível recuperá-lo depois de expirar. Não o use em contas de que precisará depois, como bancárias ou de trabalho.",
    "ru": "Одноразовым адресом пользуются, чтобы не пускать настоящую почту в рекламные базы, скачать разовый файл, получить один код подтверждения или проверить форму регистрации при разработке. Адрес работает только на приём, отправлять с него нельзя, а после истечения срока его не восстановить. Не используйте его для аккаунтов, которые понадобятся позже, например банковских или рабочих.",
    "zh": "人们使用一次性地址来避免真实邮箱进入营销名单、下载一次性文件、接收单个验证码，或测试自己开发的注册流程。它只能接收邮件，无法发送，过期后也无法恢复。请勿将其用于以后还需要使用的账户，例如银行或工作账户。"
  },
  "Looking for something else?": {
    "es": "¿Buscas otra cosa?",
    "pt": "Procura outra coisa?",
    "ru": "Ищете что-то другое?",
    "zh": "想找别的工具？"
  },
  "Data breach checker": {
    "es": "Comprobador de filtraciones",
    "pt": "Verificador de vazamentos",
    "ru": "Проверка утечек",
    "zh": "数据泄露检查"
  },
  "Free Disposable & Throwaway Email, No Signup | DisposeMail": {
    "es": "Correo desechable gratis, sin registro | DisposeMail",
    "pt": "E-mail descartável grátis, sem cadastro | DisposeMail",
    "ru": "Бесплатная одноразовая почта без регистрации | DisposeMail",
    "zh": "免费一次性邮箱，无需注册 | DisposeMail"
  },
  "DisposeMail (dispose mail) gives you a free throwaway email address instantly, with no signup. Read incoming messages in real time; the inbox deletes itself after one hour.": {
    "es": "DisposeMail te da al instante un correo desechable gratis, sin registro. Lee los mensajes entrantes en tiempo real; la bandeja se elimina sola tras una hora.",
    "pt": "O DisposeMail dá a você na hora um e-mail descartável grátis, sem cadastro. Leia as mensagens em tempo real; a caixa se apaga sozinha após uma hora.",
    "ru": "DisposeMail мгновенно выдаёт бесплатный одноразовый адрес без регистрации. Читайте входящие письма в реальном времени; ящик удаляется сам через час.",
    "zh": "DisposeMail 即时为您提供免费一次性邮箱，无需注册。实时查看收到的邮件，收件箱会在一小时后自动删除。"
  },
  "Disposable Email Checker: Is This Email Domain Disposable?": {
    "es": "Comprobador de correo desechable: ¿es desechable este dominio?",
    "pt": "Verificador de e-mail descartável: este domínio é descartável?",
    "ru": "Проверка одноразовой почты: одноразовый ли это домен?",
    "zh": "一次性邮箱检测：该邮箱域名是一次性的吗？"
  },
  "Check whether an email address or domain belongs to a known disposable email provider, and see its MX records. Free, no signup.": {
    "es": "Comprueba si un correo o dominio pertenece a un proveedor de correo desechable conocido y consulta sus registros MX. Gratis y sin registro.",
    "pt": "Verifique se um e-mail ou domínio pertence a um provedor de e-mail descartável conhecido e veja seus registros MX. Grátis e sem cadastro.",
    "ru": "Проверьте, относится ли адрес почты или домен к известным сервисам одноразовой почты, и посмотрите его MX-записи. Бесплатно, без регистрации.",
    "zh": "检查邮箱地址或域名是否属于已知的一次性邮箱服务商，并查看其 MX 记录。免费，无需注册。"
  },
  "Generated using current timestamp + MAC address (or random node). Time-based, but potentially identifiable.": {
    "es": "Generado con la marca de tiempo actual + dirección MAC (o un nodo aleatorio). Basado en tiempo, pero potencialmente identificable.",
    "pt": "Gerado com o timestamp atual + endereço MAC (ou nó aleatório). Baseado em tempo, mas potencialmente identificável.",
    "ru": "Создаётся из текущего времени и MAC-адреса (или случайного узла). Основан на времени, но потенциально позволяет идентифицировать источник.",
    "zh": "基于当前时间戳 + MAC 地址（或随机节点）生成。基于时间，但可能被用来识别来源。"
  },
  "Randomly generated. Most widely used UUID version. No time or identity information encoded.": {
    "es": "Generado al azar. Es la versión de UUID más utilizada. No codifica información de tiempo ni de identidad.",
    "pt": "Gerado aleatoriamente. É a versão de UUID mais usada. Não codifica informações de tempo nem de identidade.",
    "ru": "Генерируется случайно. Самая распространённая версия UUID. Не содержит данных о времени или личности.",
    "zh": "随机生成，是最常用的 UUID 版本，不包含时间或身份信息。"
  },
  "Time-ordered random UUID (2024 standard). Sortable by creation time — ideal for database primary keys.": {
    "es": "UUID aleatorio ordenado por tiempo (estándar de 2024). Se puede ordenar por fecha de creación: ideal para claves primarias de bases de datos.",
    "pt": "UUID aleatório ordenado por tempo (padrão de 2024). Pode ser ordenado pela data de criação — ideal para chaves primárias de banco de dados.",
    "ru": "Случайный UUID, упорядоченный по времени (стандарт 2024 года). Сортируется по времени создания — идеален для первичных ключей баз данных.",
    "zh": "按时间排序的随机 UUID（2024 年标准）。可按创建时间排序，非常适合作为数据库主键。"
  },
  "Deterministic UUID using SHA-1 hash of a name + namespace. Same input always produces the same UUID.": {
    "es": "UUID determinista basado en el hash SHA-1 de un nombre + espacio de nombres. La misma entrada siempre produce el mismo UUID.",
    "pt": "UUID determinístico baseado no hash SHA-1 de um nome + namespace. A mesma entrada sempre gera o mesmo UUID.",
    "ru": "Детерминированный UUID на основе SHA-1 от имени и пространства имён. Один и тот же ввод всегда даёт один и тот же UUID.",
    "zh": "基于名称 + 命名空间的 SHA-1 哈希生成的确定性 UUID，相同输入总是得到相同的 UUID。"
  },
  "The NIL UUID — all bits set to zero. Used as a null/empty placeholder value.": {
    "es": "El UUID NIL: todos los bits a cero. Se usa como valor nulo o vacío.",
    "pt": "O UUID NIL — todos os bits em zero. Usado como valor nulo/vazio.",
    "ru": "UUID NIL — все биты равны нулю. Используется как пустое значение-заглушка.",
    "zh": "NIL UUID：所有位均为零，用作空值占位符。"
  },
  "Microsoft-style GUID in Windows registry format with curly braces and uppercase hex.": {
    "es": "GUID al estilo Microsoft en el formato del registro de Windows, con llaves y hexadecimal en mayúsculas.",
    "pt": "GUID no estilo Microsoft, no formato do registro do Windows, com chaves e hexadecimal em maiúsculas.",
    "ru": "GUID в стиле Microsoft в формате реестра Windows: в фигурных скобках, шестнадцатеричные символы в верхнем регистре.",
    "zh": "微软风格的 GUID，采用 Windows 注册表格式，带花括号且十六进制为大写。"
  },
  "Specialized Protection for {service}": {
    "es": "Protección especializada para {service}",
    "pt": "Proteção especializada para {service}",
    "ru": "Специальная защита для {service}",
    "zh": "为 {service} 提供的专项保护"
  },
  "Why use temporary email for {service}?": {
    "es": "¿Por qué usar un correo temporal para {service}?",
    "pt": "Por que usar um e-mail temporário para {service}?",
    "ru": "Зачем использовать временную почту для {service}?",
    "zh": "为什么要为 {service} 使用临时邮箱？"
  },
  "Don't let {service} link your social activity to your permanent digital identity. A disposable address creates a secure barrier.": {
    "es": "No dejes que {service} vincule tu actividad con tu identidad digital permanente. Una dirección desechable crea una barrera segura.",
    "pt": "Não deixe o {service} vincular sua atividade à sua identidade digital permanente. Um endereço descartável cria uma barreira segura.",
    "ru": "Не позволяйте {service} связывать вашу активность с вашей постоянной цифровой личностью. Одноразовый адрес создаёт надёжный барьер.",
    "zh": "不要让 {service} 把您的活动与您长期的数字身份关联起来。一次性地址能为您筑起一道安全屏障。"
  },
  "If {service} or an associated service is breached, your primary email remains safe and unknown to hackers.": {
    "es": "Si {service} o un servicio asociado sufre una brecha, tu correo principal sigue a salvo y desconocido para los hackers.",
    "pt": "Se o {service} ou um serviço associado sofrer uma violação, seu e-mail principal continua seguro e desconhecido para os hackers.",
    "ru": "Если {service} или связанный с ним сервис будет взломан, ваш основной адрес останется в безопасности и неизвестным злоумышленникам.",
    "zh": "如果 {service} 或其关联服务遭到入侵，您的主邮箱依然安全，黑客也不会知道。"
  },
  "Home": {
    "es": "Inicio",
    "pt": "Início",
    "ru": "Главная",
    "zh": "首页"
  },
  "About Us": {
    "es": "Sobre nosotros",
    "pt": "Sobre nós",
    "ru": "О нас",
    "zh": "关于我们"
  },
  "Privacy Blog": {
    "es": "Blog de privacidad",
    "pt": "Blog de privacidade",
    "ru": "Блог о приватности",
    "zh": "隐私博客"
  },
  "Chrome & Browser Extension": {
    "es": "Extensión de Chrome y navegadores",
    "pt": "Extensão para Chrome e navegadores",
    "ru": "Расширение для Chrome и браузеров",
    "zh": "Chrome 与浏览器扩展"
  },
  "Secure Password Generator": {
    "es": "Generador de contraseñas seguras",
    "pt": "Gerador de senhas seguras",
    "ru": "Генератор надёжных паролей",
    "zh": "安全密码生成器"
  },
  "Fictional Identity Generator": {
    "es": "Generador de identidades ficticias",
    "pt": "Gerador de identidades fictícias",
    "ru": "Генератор вымышленных личностей",
    "zh": "虚构身份生成器"
  },
  "UUID v4 Generator": {
    "es": "Generador de UUID v4",
    "pt": "Gerador de UUID v4",
    "ru": "Генератор UUID v4",
    "zh": "UUID v4 生成器"
  },
  "Base64 Encoder & Decoder": {
    "es": "Codificador y decodificador Base64",
    "pt": "Codificador e decodificador Base64",
    "ru": "Кодировщик и декодер Base64",
    "zh": "Base64 编码解码器"
  },
  "Test Credit Card Generator": {
    "es": "Generador de tarjetas de crédito de prueba",
    "pt": "Gerador de cartões de crédito de teste",
    "ru": "Генератор тестовых кредитных карт",
    "zh": "测试信用卡生成器"
  },
  "Cryptographic Hash Generator": {
    "es": "Generador de hashes criptográficos",
    "pt": "Gerador de hashes criptográficos",
    "ru": "Генератор криптографических хешей",
    "zh": "加密哈希生成器"
  },
  "JWT Token Decoder": {
    "es": "Decodificador de tokens JWT",
    "pt": "Decodificador de tokens JWT",
    "ru": "Декодер токенов JWT",
    "zh": "JWT 令牌解码器"
  },
  "URL Encoder & Decoder": {
    "es": "Codificador y decodificador de URL",
    "pt": "Codificador e decodificador de URL",
    "ru": "Кодировщик и декодер URL",
    "zh": "URL 编码解码器"
  },
  "JSON Formatter & Validator": {
    "es": "Formateador y validador de JSON",
    "pt": "Formatador e validador de JSON",
    "ru": "Форматирование и проверка JSON",
    "zh": "JSON 格式化与校验"
  },
  "Text Diff Checker": {
    "es": "Comparador de textos",
    "pt": "Comparador de textos",
    "ru": "Сравнение текстов",
    "zh": "文本差异对比"
  },
  "Regular Expression Tester": {
    "es": "Probador de expresiones regulares",
    "pt": "Testador de expressões regulares",
    "ru": "Тестер регулярных выражений",
    "zh": "正则表达式测试器"
  },
  "HEX / RGB / HSL Color Converter": {
    "es": "Conversor de color HEX / RGB / HSL",
    "pt": "Conversor de cores HEX / RGB / HSL",
    "ru": "Конвертер цветов HEX / RGB / HSL",
    "zh": "HEX / RGB / HSL 颜色转换器"
  },
  "Unix Epoch Timestamp Converter": {
    "es": "Conversor de marcas de tiempo Unix",
    "pt": "Conversor de timestamp Unix",
    "ru": "Конвертер Unix-времени",
    "zh": "Unix 时间戳转换器"
  },
  "Frequently Asked Questions": {
    "es": "Preguntas frecuentes",
    "pt": "Perguntas frequentes",
    "ru": "Часто задаваемые вопросы",
    "zh": "常见问题"
  },
  "API Developer Documentation": {
    "es": "Documentación de la API para desarrolladores",
    "pt": "Documentação da API para desenvolvedores",
    "ru": "Документация API для разработчиков",
    "zh": "API 开发者文档"
  },
  "Privacy Policy": {
    "es": "Política de privacidad",
    "pt": "Política de privacidade",
    "ru": "Политика конфиденциальности",
    "zh": "隐私政策"
  },
  "Terms of Service": {
    "es": "Términos del servicio",
    "pt": "Termos de serviço",
    "ru": "Условия использования",
    "zh": "服务条款"
  },
  "Privacy & Security Blog | DisposeMail — Tips, Guides & News": {
    "es": "Blog de privacidad y seguridad | DisposeMail — Consejos, guías y noticias",
    "pt": "Blog de privacidade e segurança | DisposeMail — Dicas, guias e notícias",
    "ru": "Блог о приватности и безопасности | DisposeMail — советы, руководства и новости",
    "zh": "隐私与安全博客 | DisposeMail — 技巧、指南与资讯"
  },
  "Learn how to protect your digital privacy, stop spam, and stay anonymous online. Expert guides on disposable email, cybersecurity, and data protection from the DisposeMail team.": {
    "es": "Aprende a proteger tu privacidad digital, frenar el spam y mantener el anonimato en línea. Guías sobre correo desechable, ciberseguridad y protección de datos del equipo de DisposeMail.",
    "pt": "Aprenda a proteger sua privacidade digital, barrar o spam e permanecer anônimo online. Guias sobre e-mail descartável, cibersegurança e proteção de dados da equipe do DisposeMail.",
    "ru": "Узнайте, как защитить цифровую приватность, остановить спам и оставаться анонимным в сети. Руководства по одноразовой почте, кибербезопасности и защите данных от команды DisposeMail.",
    "zh": "了解如何保护数字隐私、阻止垃圾邮件并保持网络匿名。DisposeMail 团队带来关于一次性邮箱、网络安全和数据保护的指南。"
  },
  "Privacy & Security Blog | DisposeMail": {
    "es": "Blog de privacidad y seguridad | DisposeMail",
    "pt": "Blog de privacidade e segurança | DisposeMail",
    "ru": "Блог о приватности и безопасности | DisposeMail",
    "zh": "隐私与安全博客 | DisposeMail"
  },
  "Expert guides on digital privacy, spam prevention, disposable email, and cybersecurity. Stay anonymous — stay safe.": {
    "es": "Guías sobre privacidad digital, prevención del spam, correo desechable y ciberseguridad. Mantente anónimo, mantente seguro.",
    "pt": "Guias sobre privacidade digital, prevenção de spam, e-mail descartável e cibersegurança. Fique anônimo, fique seguro.",
    "ru": "Руководства по цифровой приватности, защите от спама, одноразовой почте и кибербезопасности. Оставайтесь анонимными — оставайтесь в безопасности.",
    "zh": "关于数字隐私、垃圾邮件防范、一次性邮箱和网络安全的指南。保持匿名，保持安全。"
  },
  "Expert guides on digital privacy, spam prevention, and cybersecurity.": {
    "es": "Guías sobre privacidad digital, prevención del spam y ciberseguridad.",
    "pt": "Guias sobre privacidade digital, prevenção de spam e cibersegurança.",
    "ru": "Руководства по цифровой приватности, защите от спама и кибербезопасности.",
    "zh": "关于数字隐私、垃圾邮件防范和网络安全的指南。"
  }
};
