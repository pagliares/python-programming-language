def transfer(accounts, source, target, value):
    """Move a value from one account to another."""
    try:
        accounts[source] -= value
        accounts[target] += value
    except:
        print("Something went wrong")
