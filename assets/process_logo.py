from PIL import Image
import os

files = os.listdir('C:/Users/jhobg/.gemini/antigravity/scratch/cvd-higienizacao/assets')
for file in files:
    if file.startswith('media__1775699749281'):
        try:
            img = Image.open('C:/Users/jhobg/.gemini/antigravity/scratch/cvd-higienizacao/assets/' + file).convert('RGBA')
            datas = img.getdata()
            new_data = []
            for item in datas:
                if item[0] < 50 and item[1] < 50 and item[2] < 50:
                    new_data.append((255, 255, 255, 0))
                else:
                    new_data.append(item)
            img.putdata(new_data)
            img.save('C:/Users/jhobg/.gemini/antigravity/scratch/cvd-higienizacao/assets/logo.png', 'PNG')
            print("Logo processed successfully")
        except Exception as e:
            print("Error processing logo:", e)
