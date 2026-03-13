function solve(array: string[]) {
    const ranges: string[][] = [];
    let total = 0;
    function compute(len: number, min: number, max: number): boolean {
        function permute(i: number, val: string) {
            if (!i) {
                const num = parseInt(val.repeat(2));
                if (num >= min && num <= max) {
                    total += num;
                }
                if (num > max)
                    return false;
                return true;
            }
            for (let j = Number(i === len); j <= 9; ++j)
                if (!permute(i - 1, val+j))
                    break;
            return true;
        }
        return permute(len, '');
    }
    function count(s: string, e: string) {
        const start = parseInt(s);
        const end = parseInt(e);
        if (start > end)
            return count(e, s);
        for (let i = s.length + (s.length % 2); i <= e.length; i += 2)
            compute(i, start, end);
        return;
    }
    for (const range of array) {
        const [s, e] = range.split('-');
        if (s.length % 2 && e.length % 2 && s.length === e.length)
            continue
        count(s, e);
    }
    return total;
}
console.log(solve(["11-22"]));
console.log(solve(["1188511880-1188511890"]))
console.log(solve(["11-22",
"95-115",
"998-1012",
"1188511880-1188511890",
"222220-222224",
"1698522-1698528",
"446443-446449",
"38593856-38593862",
"565653-565659",
"824824821-824824827",
"2121212118-2121212124"]))
console.log(solve(["6161588270-6161664791",
"128091420-128157776",
"306-494",
"510-1079",
"10977-20613",
"64552-123011",
"33-46",
"28076-52796",
"371150-418737",
"691122-766624",
"115-221",
"7426210-7504719",
"819350-954677",
"7713444-7877541",
"63622006-63661895",
"1370-1981",
"538116-596342",
"5371-8580",
"8850407-8965070",
"156363-325896",
"47-86",
"452615-473272",
"2012-4265",
"73181182-73335464",
"1102265-1119187",
"3343315615-3343342551",
"8388258268-8388317065",
"632952-689504",
"3-22",
"988344-1007943"]));