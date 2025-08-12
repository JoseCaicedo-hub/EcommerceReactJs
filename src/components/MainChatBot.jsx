import React, { Component } from "react";
import ChatBot from "react-simple-chatbot";
import { ThemeProvider } from "styled-components";
import "./ChatBotCustom.css"; // nuevo archivo CSS

const DiseñoChat = {
  background: "#fdfaf5",
  fontFamily: "'Segoe UI', sans-serif",
  headerBgColor: "#a67c52",
  headerFontColor: "#ffffff",
  headerFontSize: "18px",
  botBubbleColor: "#d9c8a9",
  botFontColor: "#3e2f1c",
  userBubbleColor: "#b3c7a6",
  userFontColor: "#3e2f1c",
  borderRadius: "10px",
};

export default class MainChatBot extends Component {
  validarNombre = (value) => {
    if (value.length < 3) {
      return "El nombre debe tener al menos 3 caracteres";
    }
    if (value.length > 15) {
      return "El nombre debe tener máximo 15 caracteres";
    }
    if (/\d/.test(value)) {
      return "El nombre no puede contener números";
    }
    if (value.charAt(0) !== value.charAt(0).toUpperCase()) {
      return "El nombre debe comenzar con mayúscula.";
    }
    return true;
  };

  render() {
    return (
      <ThemeProvider theme={DiseñoChat}>
        <ChatBot
          headerTitle="💎 Asistente Virtual"
          botAvatar="https://cdn-icons-png.flaticon.com/512/4712/4712109.png"
          userAvatar="https://cdn-icons-png.flaticon.com/512/1077/1077012.png"
          style={{
            boxShadow: "0 6px 25px rgba(0, 0, 0, 0.2)",
            borderRadius: "14px",
            border: "2px solid #a67c52",
            maxWidth: "350px",
          }}
          contentStyle={{
            background: "linear-gradient(145deg, #fdfaf5, #f3e9dc)",
            color: "#3e2f1c",
            fontSize: "15px",
            padding: "10px",
            borderRadius: "0 0 14px 14px",
          }}
          inputStyle={{
            background: "#fff8f0",
            border: "1px solid #a67c52",
            borderRadius: "6px",
            padding: "8px",
            fontSize: "14px",
            color: "#3e2f1c",
          }}
          bubbleStyle={{
            padding: "8px 12px",
            borderRadius: "10px",
          }}
          steps={[
            {
              id: "intro",
              message:
                "💎 Bienvenido a nuestra tienda premium de cremas para la piel. ¿Cómo te llamas?",
              trigger: "nombre",
            },
            {
              id: "nombre",
              user: true,
              validator: this.validarNombre,
              trigger: "saludo",
            },
            {
              id: "saludo",
              message:
                "Encantado de conocerte {previousValue} ✨. ¿Qué tipo de asesoría necesitas?",
              trigger: "tipoAsesoria",
            },
            {
              id: "tipoAsesoria",
              options: [
                {
                  value: "productos",
                  label: "🧴 Información sobre productos",
                  trigger: "infoProductos",
                },
                {
                  value: "promociones",
                  label: "💸 Promociones y descuentos",
                  trigger: "promociones",
                },
                {
                  value: "personalizada",
                  label: "🤝 Asesoría personalizada",
                  trigger: "asesoriaPersonalizada",
                },
              ],
            },
            {
              id: "infoProductos",
              message:
                "Tenemos cremas para piel seca, grasa, mixta y sensible. ¿Quieres que te recomiende alguna? 💙",
              trigger: "quieresRecomendacion",
            },
            {
              id: "quieresRecomendacion",
              options: [
                { value: "si", label: "Sí", trigger: "recomendacionCremas" },
                { value: "no", label: "No", trigger: "fin" },
              ],
            },
            {
              id: "recomendacionCremas",
              message:
                "✨ Recomendaciones:\n- Crema Hidratante Aloe Vera 🌿\n- Crema Antiarrugas Revitalizante 💧\n- Crema Protectora FPS 50 ☀️\n¿Quieres ayuda con algo más?",
              trigger: "finOpcional",
            },
            {
              id: "promociones",
              message:
                "🎉 Tenemos 20% OFF en toda la línea hidratante. ¡Aprovecha antes de que acabe!",
              trigger: "fin",
            },
            {
              id: "asesoriaPersonalizada",
              message:
                "📞 Para asesoría personalizada, contáctanos al: +57 300 123 4567. ¿Quieres algo más?",
              trigger: "finOpcional",
            },
            {
              id: "finOpcional",
              options: [
                { value: "si", label: "Sí", trigger: "saludo" },
                { value: "no", label: "No, gracias", trigger: "despedida" },
              ],
            },
            {
              id: "fin",
              message: "¿Puedo ayudarte con algo más? 💬",
              trigger: "finOpcional",
            },
            {
              id: "despedida",
              message:
                "💙 ¡Gracias por visitarnos! Que tengas un excelente día ✨",
              end: true,
            },
          ]}
        />
      </ThemeProvider>
    );
  }
}
