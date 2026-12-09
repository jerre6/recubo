def convertFile(filename, function_name):
    with open(filename) as file:
        groups = [[line for line in group.split("\n")] for group in file.read().split("\n\n")]
        return 'function ' + function_name + '() { return ' + str(groups) + '; }'

if __name__ == '__main__':
    recuperatie = convertFile("formaten/recuperatie.txt", 'getRecuperatieFormaten')
    overstocks = convertFile("formaten/overstocks.txt", 'getOverstocksFormaten')
    nieuwe = convertFile("formaten/nieuwe.txt", 'getNieuweFormaten')
    output = '\n'.join([recuperatie, overstocks, nieuwe])

    with open('public/js/formaten.js', 'w+') as file:
        file.write(output)
