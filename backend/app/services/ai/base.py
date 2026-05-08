from abc import ABC, abstractmethod

class AIClient(ABC):
    @abstractmethod
    async def vision_call(self, image_bytes: bytes, prompt: str) -> str:
        pass

    @abstractmethod
    async def text_call(self, prompt: str) -> str:
        pass
