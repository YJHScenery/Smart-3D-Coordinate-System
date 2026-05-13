#include <QGuiApplication>
#include <QQmlApplicationEngine>
#include <QQmlEngine>

#include "src/SimpleGeometry.h"

int main(int argc, char* argv[]) {
	QGuiApplication app(argc, argv);

	qmlRegisterType<SimpleGeometry>("CustomGeometry", 1, 0, "SimpleGeometry");

	QQmlApplicationEngine engine;
	const QUrl url(QStringLiteral("qrc:/qml/qml/Main.qml"));
	QObject::connect(
		&engine,
		&QQmlApplicationEngine::objectCreated,
		&app,
		[url](QObject* obj, const QUrl& objUrl) {
			if (!obj && url == objUrl) {
				QCoreApplication::exit(-1);
			}
		},
		Qt::QueuedConnection);
	engine.load(url);

	return app.exec();
}
