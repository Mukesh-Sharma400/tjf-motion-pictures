import styled from "styled-components";
import emailjs from "@emailjs/browser";
import { Toast } from "@/app/components/Toast";
import { emailSettings } from "@/app/data/site";
import { useEffect, useId, useRef, useState } from "react";

export const ContactPopup = ({ handleClose }) => {
  const form = useRef();
  const closeBtnRef = useRef(null);
  const popupRef = useRef(null);
  const fieldId = useId();
  const timeoutRef = useRef(null);
  const isClosingRef = useRef(false);
  const [opacity, setOpacity] = useState(false);
  const [isSending, setIsSending] = useState(false);
  const [toast, setToast] = useState({ visible: false, message: "" });

  // Fades the popup out, then unmounts it after `delay` ms
  const closePopup = (delay = 1000) => {
    if (isClosingRef.current) return;
    isClosingRef.current = true;
    setOpacity(false);
    setTimeout(handleClose, delay);
  };

  const showToast = (message) => {
    setToast({ visible: true, message });
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }
    timeoutRef.current = setTimeout(() => {
      setToast({ visible: false, message: "" });
    }, 2000);
  };

  // Accepts Indian and international numbers with spaces, dashes or brackets,
  // e.g. "98765 43210", "+91 98765 43210", "+44 (20) 7946 0958".
  // Returns the number without separators, or null if invalid.
  const normalisePhone = (value) => {
    const phone = value.replace(/[\s\-().]/g, "");
    return /^\+?\d{8,15}$/.test(phone) ? phone : null;
  };

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (isSending) return;

    const formEl = form.current;
    if (!formEl.reportValidity()) {
      showToast("Please fill out all required fields correctly");
      return;
    }

    const nameInput = formEl.elements.from_name;
    const emailInput = formEl.elements.from_email;
    const phoneInput = formEl.elements.phone_number;
    const messageInput = formEl.elements.message;

    const name = nameInput.value.trim();
    if (name.length < 2 || !/\p{L}/u.test(name)) {
      showToast("Please enter your name");
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(emailInput.value.trim())) {
      showToast("Please enter a valid email address");
      return;
    }

    const phone = normalisePhone(phoneInput.value);
    if (!phone) {
      showToast("Please enter a valid phone number");
      return;
    }

    if (messageInput.value.trim().length < 10) {
      showToast("Please tell us a little more (at least 10 characters)");
      return;
    }

    // Send cleaned-up values
    nameInput.value = name;
    emailInput.value = emailInput.value.trim();
    phoneInput.value = phone;

    setIsSending(true);
    emailjs
      .sendForm(
        emailSettings.serviceId,
        emailSettings.templateId,
        formEl,
        emailSettings.publicKey
      )
      .then(
        () => {
          showToast("Message sent, Thank you for contacting!");
          formEl.reset();
          // Stay mounted until the "Message sent" toast has gone
          closePopup(2500);
        },
        () => {
          showToast("Oops something went wrong, please try again");
          setIsSending(false);
        }
      );
  };

  useEffect(() => {
    // Move focus into the popup, and back to where it was afterwards
    const previouslyFocused = document.activeElement;
    setOpacity(true);
    closeBtnRef.current?.focus();
    return () => {
      clearTimeout(timeoutRef.current);
      previouslyFocused?.focus?.();
    };
  }, []);

  // Keeps Tab inside the popup while it is open
  const trapFocus = (event) => {
    const focusable = popupRef.current.querySelectorAll(
      "button:not(:disabled), input, textarea"
    );
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    const active = document.activeElement;
    const isOutside = !popupRef.current.contains(active);

    if (event.shiftKey && (active === first || isOutside)) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && (active === last || isOutside)) {
      event.preventDefault();
      first.focus();
    }
  };

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === "Escape") closePopup();
      if (event.key === "Tab" && !isClosingRef.current) trapFocus(event);
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  });

  return (
    <>
      <ToastWrapper $showToast={toast.visible} role="status">
        <Toast message={toast.message} />
      </ToastWrapper>
      <PopupOverlay $opacity={opacity}>
        <PopupContainer
          ref={popupRef}
          $opacity={opacity}
          role="dialog"
          aria-modal="true"
          aria-label="Contact us"
        >
          <CloseBtn
            ref={closeBtnRef}
            type="button"
            aria-label="Close"
            onClick={() => closePopup()}
          >
            <i className="bi bi-x-circle-fill"></i>
          </CloseBtn>
          <ContactForm ref={form} onSubmit={handleSendMessage}>
            <FieldContainer>
              <Label htmlFor={`${fieldId}-from_name`}>Your Full Name</Label>
              <TextBox
                placeholder="John Doe"
                id={`${fieldId}-from_name`}
                name="from_name"
                autoComplete="name"
                required
              />
            </FieldContainer>
            <EmailPhoneWrapper>
              <FieldContainer>
                <Label htmlFor={`${fieldId}-from_email`}>Your Email</Label>
                <TextBox
                  type="email"
                  inputMode="email"
                  autoComplete="email"
                  placeholder="john.doe@gmail.com"
                  id={`${fieldId}-from_email`}
                  name="from_email"
                  required
                />
              </FieldContainer>
              <FieldContainer>
                <Label htmlFor={`${fieldId}-phone_number`}>
                  Your Phone Number
                </Label>
                <TextBox
                  type="tel"
                  inputMode="tel"
                  autoComplete="tel"
                  placeholder="98765 43210"
                  id={`${fieldId}-phone_number`}
                  name="phone_number"
                  required
                />
              </FieldContainer>
            </EmailPhoneWrapper>
            <FieldContainer>
              <Label htmlFor={`${fieldId}-message`}>Your Message</Label>
              <TextArea
                placeholder="Type your message here..."
                id={`${fieldId}-message`}
                name="message"
                required
              />
            </FieldContainer>
            <Button type="submit" disabled={isSending} aria-busy={isSending}>
              {isSending ? "Sending..." : "Send Message"}
            </Button>
          </ContactForm>
        </PopupContainer>
      </PopupOverlay>
    </>
  );
};

const ToastWrapper = styled.div`
  position: fixed;
  top: ${(props) => (props.$showToast ? "10%" : "-20%")};
  left: 50%;
  transform: translateX(-50%);
  z-index: 17;
  transition: all 0.5s ease-in-out;
`;

const PopupOverlay = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  width: 100%;
  z-index: 16;
  cursor: default;
  background-color: rgba(0, 0, 0, 0.5);
  backdrop-filter: blur(2px);
  /* Once faded out, let clicks and focus through to the page */
  pointer-events: ${(props) => (props.$opacity === false ? "none" : "auto")};
  opacity: ${(props) => (props.$opacity === false ? 0 : 1)};
  transition: all 0.5s ease-in-out;
`;

const PopupContainer = styled.div`
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 75%;
  max-width: 900px;
  max-height: 90%;
  overflow-y: auto;
  border-radius: 10px;
  padding: 2.5rem;
  background: #0f0f0f;
  box-shadow: 0 0px 20px rgba(0, 0, 0, 0.5);
  opacity: ${(props) => (props.$opacity === false ? 0 : 1)};
  transition: all 0.5s ease-in-out;

  @media (max-width: 426px) {
    width: 90%;
    padding: 3rem 1.25rem 1.25rem;
  }
`;

const CloseBtn = styled.button`
  padding: 0;
  border-radius: 50%;
  background: transparent;
  z-index: 1;
  width: 25px;
  height: 25px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 25px;
  position: absolute;
  top: 1rem;
  right: 1rem;
  color: #b92314;
  cursor: pointer;
  transition: all 0.5s ease-in-out;
`;

const ContactForm = styled.form`
  display: flex;
  flex-direction: column;
  gap: 1rem;
  position: relative;
  transition: all 0.5s ease-in-out;
`;

const FieldContainer = styled.div`
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: 5px;
  transition: all 0.5s ease-in-out;
`;

const Label = styled.label`
  font-size: 18px;
  line-height: 18px;
  font-weight: 500;
  color: white;
  transition: all 0.5s ease-in-out;

  @media (max-width: 768px) {
    font-size: 16px;
    line-height: 16px;
  }

  @media (max-width: 426px) {
    font-size: 14px;
    line-height: 14px;
  }
`;

const TextBox = styled.input`
  width: 100%;
  height: 50px;
  font-size: 20px;
  padding: 0 1rem;
  border-radius: 10px;
  color: white;
  background: #272727;
  border: 1px solid rgba(0, 0, 0, 1) !important;
  transition: all 0.5s ease-in-out;

  @media (max-width: 768px) {
    font-size: 18px;
  }

  @media (max-width: 426px) {
    font-size: 16px;
  }

  &::placeholder {
    color: rgba(255, 255, 255, 0.5);
  }
`;

const TextArea = styled.textarea`
  width: 100%;
  min-height: 150px;
  font-size: 20px;
  padding: 0.5rem 1rem;
  border-radius: 10px;
  color: white;
  background: #272727;
  border: 1px solid rgba(0, 0, 0, 1) !important;
  transition: all 0.5s ease-in-out;

  @media (max-width: 768px) {
    font-size: 18px;
  }

  @media (max-width: 426px) {
    font-size: 16px;
  }

  &::placeholder {
    color: rgba(255, 255, 255, 0.5);
  }
`;

const EmailPhoneWrapper = styled.div`
  display: flex;
  align-items: center;
  gap: 2rem;
  transition: all 0.5s ease-in-out;

  @media (max-width: 426px) {
    flex-direction: column;
    gap: 1rem;
  }
`;

const Button = styled.button`
  font-size: 20px;
  font-weight: 600;
  text-transform: uppercase;
  color: white;
  background-color: #191e47;
  border-radius: 10px;
  width: 100%;
  height: 50px;
  transition: all 0.5s ease-in-out;

  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }
`;
