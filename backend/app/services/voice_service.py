"""Voice engine readiness service for the foundation phase."""

from app.core.config import Settings
from app.schemas.common import VoiceStatus


def get_voice_status(settings: Settings) -> VoiceStatus:
    """Report whether optional ASR, TTS, and LLM credentials are configured."""
    llm_configured = bool(settings.gemini_api_key)
    asr_configured = (
        settings.asr_provider.lower() not in {"", "unconfigured", "none"}
        and bool(settings.asr_api_key)
    )
    tts_configured = (
        settings.tts_provider.lower() not in {"", "unconfigured", "none"}
        and bool(settings.tts_api_key)
    )
    fully_configured = llm_configured and asr_configured and tts_configured

    if fully_configured:
        message = "Voice and conversational providers are configured."
    else:
        message = (
            "Voice services are being configured. The foundation platform runs "
            "without active ASR, TTS, or Gemini credentials."
        )

    return VoiceStatus(
        configured=fully_configured,
        asr_provider=settings.asr_provider,
        tts_provider=settings.tts_provider,
        llm_configured=llm_configured,
        message=message,
    )
