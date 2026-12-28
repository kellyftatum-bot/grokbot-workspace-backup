import sys
from PIL import Image
h,n=sys.argv[1],sys.argv[2]
im=Image.open('/cursor/stores/store-060cf528-6e27-4678-a554-231299c05d60/grok-bot/agents/b9cd18f2-7b53-47a5-a9e1-1efbc99ccdd2/assets/'+h+'.jpg').convert('RGB')
if n=='cover': im.resize((864,1152),Image.LANCZOS).save('/workspace/cody-book-2/cover-art.jpg',quality=92)
else: im.resize((1152,864),Image.LANCZOS).save('/workspace/cody-book-2/art/'+n+'.jpg',quality=92)
