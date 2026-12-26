function handleFileSelect(evt) {
        var files = evt.target.files; // объект FileList

        // Прокручиваем FileList и визуализируем файлы изображений в виде миниатюр
        for (var i = 0, f; f = files[i]; i++) {

            // Обрабатываем только файлы изображений
            if (!f.type.match('image.*')) {
                continue;
            }

            var reader = new FileReader();

            // Ставим обработчик загрузки файла для вывода информации о файле
            reader.onload = (function(theFile) {
                return function(e) {
                    // Отрисовка миниатюры
                    var span = document.createElement('span');
                    span.innerHTML = ['<img class="thumb" src="', e.target.result,
                        '" title="', theFile.name, '"/>'].join('');
                    document.getElementById('list').insertBefore(span, null);
                };
            })(f);

            // Читаем файл изображения как URL-адрес данных
            reader.readAsDataURL(f);
        }
    }

document.getElementById('files').addEventListener('change', handleFileSelect, false);
