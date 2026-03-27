import time

def main():
    print("AvitoLoader worker started")
    while True:
        print("Polling Avito statuses / checking delayed Telegram posts...")
        time.sleep(30)

if __name__ == "__main__":
    main()
