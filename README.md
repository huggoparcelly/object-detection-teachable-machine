# Detecção de Objetos com Teachable Machine

Este projeto foi desenvolvido como parte dos estudos da **pós-graduação em Deep Learning**, com o objetivo de aplicar na prática conceitos de **visão computacional** e **classificação de imagens** utilizando o [**Teachable Machine**](https://teachablemachine.withgoogle.com/) do Google.

---

## 🎯 Objetivo

Criar uma aplicação web simples capaz de **reconhecer objetos em tempo real** utilizando a webcam, e **reagir automaticamente** às detecções feitas por um modelo treinado no Teachable Machine.

No caso deste projeto, o modelo foi treinado para identificar dois objetos:

- 🥤 **Garrafa**  
- ☕ **Xícara**
- 🖊️ **Caneta**
- 🖱️ **Mouse**

Um exemplo é quando o modelo detecta uma xícara, a aplicação exibe a mensagem **“☕ Hora do café!”**.

---

## 🧠 Sobre o Teachable Machine

O **Teachable Machine** é uma ferramenta experimental desenvolvida pelo Google que permite **treinar modelos de aprendizado de máquina de forma simples e visual**, sem necessidade de escrever código.

Ele suporta três tipos principais de modelos:
- Classificação de **imagens**
- Reconhecimento de **sons**
- Detecção de **poses corporais**

Neste projeto, foi utilizada a opção de **classificação de imagem**, exportando o modelo no formato **TensorFlow.js** para integração com uma página web.

---

## ⚙️ Tecnologias utilizadas

- **HTML5**  
- **CSS3**  
- **JavaScript (ES6)**  
- **TensorFlow.js**  
- **Teachable Machine Image Library**

---

## 🚀 Como executar o projeto

1. Clone este repositório:
   ```bash
   git clone https://github.com/huggoparcelly/object-detection-teachable-machine.git
