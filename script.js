document.addEventListener('DOMContentLoaded', () => {
  const markdownInput = document.getElementById('markdown-input');
  const htmlOutput = document.getElementById('html-output');
  const toolbar = document.querySelector('.toolbar');
  const downloadMd = document.getElementById('download-md');
  const downloadHtml = document.getElementById('download-html');
  const wordCountEl = document.getElementById('word-count');
  const charCountEl = document.getElementById('char-count');
  const readTimeEl = document.getElementById('read-time');
  const notificationArea = document.getElementById('notification-area');

  // Configure marked to use highlight.js
  marked.setOptions({
    highlight: function(code, lang) {
      const language = hljs.getLanguage(lang) ? lang : 'plaintext';
      return hljs.highlight(code, { language }).value;
    }
  });

  // Function to show a notification
  const showNotification = (message) => {
    const notification = document.createElement('div');
    notification.classList.add('notification');
    notification.textContent = message;
    notificationArea.appendChild(notification);
    setTimeout(() => {
      notification.style.opacity = '1';
    }, 10);
    setTimeout(() => {
      notification.style.opacity = '0';
      setTimeout(() => {
        notification.remove();
      }, 500);
    }, 3000);
  };

  // Function to update status bar
  const updateStatusBar = () => {
    const text = markdownInput.value;
    const words = text.match(/\b\w+\b/g) || [];
    const wordCount = words.length;
    const charCount = text.length;
    const readTime = Math.ceil(wordCount / 200);

    wordCountEl.textContent = `Words: ${wordCount}`;
    charCountEl.textContent = `Chars: ${charCount}`;
    readTimeEl.textContent = `Read time: ${readTime} min`;
  };

  // Function to update the preview
  const updatePreview = () => {
    const markdownText = markdownInput.value;
    htmlOutput.innerHTML = marked.parse(markdownText);
    localStorage.setItem('markdown-text', markdownText);
    updateStatusBar();
  };

  // Event listener for input changes
  markdownInput.addEventListener('input', updatePreview);

  // Toolbar functionality
  toolbar.addEventListener('click', (e) => {
    if (e.target.tagName !== 'BUTTON') return;

    const buttonId = e.target.id;
    const selectionStart = markdownInput.selectionStart;
    const selectionEnd = markdownInput.selectionEnd;
    const selectedText = markdownInput.value.substring(selectionStart, selectionEnd);

    let newText;

    switch (buttonId) {
      case 'bold':
        newText = `**${selectedText}**`;
        break;
      case 'italic':
        newText = `*${selectedText}*`;
        break;
      case 'heading':
        newText = `# ${selectedText}`;
        break;
      case 'link':
        newText = `[${selectedText}](http://example.com)`;
        break;
      case 'image':
        newText = `![${selectedText}](http://example.com/image.jpg)`;
        break;
      case 'list-ul':
        newText = selectedText.split('\n').map(line => `* ${line}`).join('\n');
        break;
      case 'list-ol':
        newText = selectedText.split('\n').map((line, index) => `${index + 1}. ${line}`).join('\n');
        break;
      case 'quote':
        newText = `> ${selectedText}`;
        break;
      case 'code':
        newText = `\`\`\`\n${selectedText}\n\`\`\``;
        break;
    }

    markdownInput.value =
      markdownInput.value.substring(0, selectionStart) +
      newText +
      markdownInput.value.substring(selectionEnd);

    updatePreview();
    markdownInput.focus();
  });

  // Download functionality
  const downloadFile = (filename, content, contentType) => {
    const a = document.createElement('a');
    const blob = new Blob([content], { type: contentType });
    a.href = URL.createObjectURL(blob);
    a.download = filename;
    a.click();
    URL.revokeObjectURL(a.href);
    showNotification(`${filename} downloaded.`);
  };

  downloadMd.addEventListener('click', () => {
    downloadFile('document.md', markdownInput.value, 'text/markdown');
  });

  downloadHtml.addEventListener('click', () => {
    downloadFile('document.html', htmlOutput.innerHTML, 'text/html');
  });

  // Load from local storage
  const savedText = localStorage.getItem('markdown-text');
  if (savedText) {
    markdownInput.value = savedText;
  }

  // Initial conversion
  updatePreview();
});

function createDropDown() {
  const dropDown = document.createElement("select");
  dropDown.classList.add("dropdown");

  const selectOption = document.createElement("option");
  selectOption.value = "";
  selectOption.textContent = "Select your destiny";
  selectOption.selected = true;
  selectOption.disabled = true;
  dropDown.appendChild(selectOption);

  const mailOption = document.createElement("option");
  mailOption.value = "mailto:Sayyadsharibali@gmail.com";
  mailOption.textContent = "Send a mail";
  dropDown.appendChild(mailOption);

  const telegramOption = document.createElement("option");
  telegramOption.value = "https://t.me/sharib_ali_bot";
  telegramOption.textContent = "Make a conversation on Telegram";
  dropDown.appendChild(telegramOption);

  const channelOption = document.createElement("option");
  channelOption.value = "https://t.me/+m7NBmQbP4uI2ZTJl";
  channelOption.textContent = "Telegram channel for updates and much more";
  dropDown.appendChild(channelOption);

  const infoOption = document.createElement("option");
  infoOption.value = "info";
  infoOption.textContent = "More info (Version 1.5)";
  dropDown.appendChild(infoOption);

  document.body.appendChild(dropDown);

  dropDown.click();

  dropDown.addEventListener("change", function() {
    if (this.value === "info") {
      showNotification("Developer: Syed Sharib Ali. Version: 1.5.");
    } else {
      window.location.href = this.value;
    }
  });
}
